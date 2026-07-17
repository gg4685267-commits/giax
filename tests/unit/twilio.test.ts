import { describe, it, expect, vi } from "vitest";
import { sendTwilioMessage, toE164 } from "@/server/notifications/twilio";

/**
 * Coverage for the Twilio transport, against a MOCKED fetch.
 *
 * Stated plainly because it matters: no message has ever been sent through this
 * code. There are no Twilio credentials on this project, so what is proven here
 * is the request GIAx would construct and how it reads the answers back — not
 * that Twilio accepts it, and not that anything arrives on a handset.
 */

const CONFIG = {
  accountSid: "ACtest",
  authToken: "token",
  smsFrom: "+15017122661",
  whatsappFrom: "+14155238886",
};

const respond = (status: number, body: unknown) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe("toE164", () => {
  it("keeps a number that is already E.164", () => {
    expect(toE164("+919876543210")).toBe("+919876543210");
  });

  it("adds the country code to a bare local number", () => {
    expect(toE164("9876543210", "+91")).toBe("+919876543210");
  });

  it("does not double the country code", () => {
    // "919876543210" already carries 91 — prefixing again would dial +9191…
    expect(toE164("919876543210", "+91")).toBe("+919876543210");
  });

  it("strips the formatting people actually type", () => {
    expect(toE164("(987) 654-3210", "+91")).toBe("+919876543210");
    expect(toE164("98765 43210", "+91")).toBe("+919876543210");
  });

  it("rejects what cannot be a number", () => {
    expect(toE164("", "+91")).toBeNull();
    expect(toE164("abc", "+91")).toBeNull();
    expect(toE164("123", "+91")).toBeNull();
  });
});

describe("sendTwilioMessage", () => {
  it("refuses when Twilio is not configured, rather than pretending", async () => {
    const r = await sendTwilioMessage({ channel: "sms", to: "+919876543210", body: "hi", config: null });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toMatch(/not configured/i);
  });

  it("builds a plain SMS request", async () => {
    const fetchImpl = respond(201, { sid: "SM123", status: "queued" });
    const r = await sendTwilioMessage({
      channel: "sms",
      to: "+919876543210",
      body: "GIAx — OS attendance: 68%",
      config: CONFIG,
      fetchImpl,
    });

    expect(r.ok).toBe(true);
    if (r.ok) expect(r.sid).toBe("SM123");

    const [url, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toContain("/Accounts/ACtest/Messages.json");
    const body = new URLSearchParams((init as RequestInit).body as string);
    expect(body.get("To")).toBe("+919876543210");
    expect(body.get("From")).toBe("+15017122661");
    expect(body.get("Body")).toContain("OS attendance");
    // No DLT registration configured => the fields must be absent, not empty.
    expect(body.has("DltPeId")).toBe(false);
  });

  it("prefixes both addresses for WhatsApp — the prefix IS the channel", async () => {
    const fetchImpl = respond(201, { sid: "SM999", status: "queued" });
    await sendTwilioMessage({ channel: "whatsapp", to: "+919876543210", body: "hi", config: CONFIG, fetchImpl });

    const [, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    const body = new URLSearchParams((init as RequestInit).body as string);
    expect(body.get("To")).toBe("whatsapp:+919876543210");
    expect(body.get("From")).toBe("whatsapp:+14155238886");
  });

  it("attaches the India DLT fields only when registered, and only to SMS", async () => {
    const withDlt = { ...CONFIG, dltPeId: "1101234567890123456", dltTemplateId: "1107654321098765432" };

    const smsFetch = respond(201, { sid: "SM1", status: "queued" });
    await sendTwilioMessage({ channel: "sms", to: "+919876543210", body: "hi", config: withDlt, fetchImpl: smsFetch });
    const smsBody = new URLSearchParams(
      ((smsFetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0][1] as RequestInit).body as string,
    );
    expect(smsBody.get("DltPeId")).toBe("1101234567890123456");
    expect(smsBody.get("DltTemplateId")).toBe("1107654321098765432");

    // WhatsApp is not subject to DLT; sending these would be noise.
    const waFetch = respond(201, { sid: "SM2", status: "queued" });
    await sendTwilioMessage({ channel: "whatsapp", to: "+919876543210", body: "hi", config: withDlt, fetchImpl: waFetch });
    const waBody = new URLSearchParams(
      ((waFetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0][1] as RequestInit).body as string,
    );
    expect(waBody.has("DltPeId")).toBe(false);
  });

  it("never retries a recipient who opted out", async () => {
    const r = await sendTwilioMessage({
      channel: "sms",
      to: "+919876543210",
      body: "hi",
      config: CONFIG,
      fetchImpl: respond(400, { code: 21610, message: "Attempt to send to unsubscribed recipient" }),
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.code).toBe(21610);
      expect(r.retryable).toBe(false); // retrying ignores someone who said STOP
      expect(r.message).toMatch(/STOP/);
    }
  });

  it("explains an India carrier block in terms of DND/DLT", async () => {
    const r = await sendTwilioMessage({
      channel: "sms",
      to: "+919876543210",
      body: "hi",
      config: CONFIG,
      fetchImpl: respond(400, { code: 30004, message: "Message blocked" }),
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.message).toMatch(/DND|DLT/);
      expect(r.retryable).toBe(false);
    }
  });

  it("treats an unreachable handset as retryable but a bad number as permanent", async () => {
    const transient = await sendTwilioMessage({
      channel: "sms", to: "+919876543210", body: "hi", config: CONFIG,
      fetchImpl: respond(400, { code: 30003, message: "Unreachable" }),
    });
    expect(transient.ok === false && transient.retryable).toBe(true);

    const permanent = await sendTwilioMessage({
      channel: "sms", to: "+919876543210", body: "hi", config: CONFIG,
      fetchImpl: respond(400, { code: 21211, message: "Invalid To" }),
    });
    expect(permanent.ok === false && permanent.retryable).toBe(false);
  });

  it("treats a Twilio 5xx as retryable — that outage is theirs, not ours", async () => {
    const r = await sendTwilioMessage({
      channel: "sms", to: "+919876543210", body: "hi", config: CONFIG,
      fetchImpl: respond(503, { message: "Service unavailable" }),
    });
    expect(r.ok === false && r.retryable).toBe(true);
  });

  it("reports a network failure instead of throwing", async () => {
    const r = await sendTwilioMessage({
      channel: "sms", to: "+919876543210", body: "hi", config: CONFIG,
      fetchImpl: (async () => {
        throw new Error("ECONNRESET");
      }) as unknown as typeof fetch,
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.retryable).toBe(true);
  });

  it("refuses a channel with no sender configured", async () => {
    const r = await sendTwilioMessage({
      channel: "whatsapp", to: "+919876543210", body: "hi",
      config: { ...CONFIG, whatsappFrom: "" },
      fetchImpl: respond(201, {}),
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toMatch(/WhatsApp sender/i);
  });
});

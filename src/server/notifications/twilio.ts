import "server-only";

/**
 * Twilio transport for SMS and WhatsApp.
 *
 * Plain fetch against the REST API rather than the SDK — the same call the
 * `twilio` npm package would make, without adding a dependency to send one HTTP
 * request. One `messages.create` covers both channels; the channel is decided
 * entirely by the sender/recipient address format (`whatsapp:` prefix or not).
 *
 * ── HONEST STATUS ─────────────────────────────────────────────────────────
 * This module has never sent a message. There are no Twilio credentials on this
 * project, so nothing here has been exercised against the live API — only its
 * request construction and error mapping are unit-tested, against a mocked
 * fetch. `isTwilioConfigured()` is what every caller must branch on, so an
 * unconfigured deployment says so instead of silently failing.
 *
 * ── INDIA / DLT ───────────────────────────────────────────────────────────
 * SMS to +91 needs TRAI DLT registration: a Principal Entity ID and a
 * PRE-REGISTERED template for every message body. An unregistered body is
 * dropped by the carrier (error 30004), not rejected by the API — so it looks
 * sent and never arrives. `dltPeId` / `dltTemplateId` below carry those values
 * once they exist. WhatsApp is NOT subject to DLT.
 */

const API = "https://api.twilio.com/2010-04-01";

export type TwilioChannel = "sms" | "whatsapp";

export type SendResult =
  | { ok: true; sid: string; status: string }
  | { ok: false; code: number | null; message: string; retryable: boolean };

export type TwilioConfig = {
  accountSid: string;
  authToken: string;
  smsFrom: string;
  whatsappFrom: string;
  dltPeId?: string;
  dltTemplateId?: string;
};

export function readTwilioConfig(): TwilioConfig | null {
  const accountSid = process.env.TWILIO_ACCOUNT_SID ?? "";
  const authToken = process.env.TWILIO_AUTH_TOKEN ?? "";
  if (!accountSid || !authToken) return null;
  return {
    accountSid,
    authToken,
    smsFrom: process.env.TWILIO_SMS_FROM ?? "",
    whatsappFrom: process.env.TWILIO_WHATSAPP_FROM ?? "",
    dltPeId: process.env.TWILIO_DLT_PE_ID || undefined,
    dltTemplateId: process.env.TWILIO_DLT_TEMPLATE_ID || undefined,
  };
}

export const isTwilioConfigured = (): boolean => readTwilioConfig() !== null;

export function isChannelConfigured(channel: TwilioChannel): boolean {
  const c = readTwilioConfig();
  if (!c) return false;
  return channel === "sms" ? Boolean(c.smsFrom) : Boolean(c.whatsappFrom);
}

/**
 * Errors worth naming. Everything else falls through to Twilio's own message —
 * inventing friendlier text for a code we have not thought about would hide it.
 *
 * `retryable` decides whether the dispatcher may try again later. Opt-out and
 * unregistered-sender are permanent: retrying burns money and, for 21610,
 * ignores a person who explicitly said stop.
 */
const ERRORS: Record<number, { message: string; retryable: boolean }> = {
  21211: { message: "That phone number is not a valid number.", retryable: false },
  21408: { message: "Twilio is not permitted to send to that country. Enable the region in Twilio's Geo Permissions.", retryable: false },
  21610: { message: "This number has replied STOP and is unsubscribed. Twilio will not deliver to it until they send START.", retryable: false },
  21612: { message: "Twilio cannot route to that number from this sender.", retryable: false },
  21614: { message: "That number cannot receive SMS.", retryable: false },
  21900: { message: "The India DLT Principal Entity ID (TWILIO_DLT_PE_ID) is invalid.", retryable: false },
  21901: { message: "The India DLT template ID does not match a registered template.", retryable: false },
  30003: { message: "The handset is unreachable (off or out of coverage).", retryable: true },
  30004: { message: "The carrier blocked the message. For an Indian number this usually means DND, or a body that is not a registered DLT template.", retryable: false },
  30006: { message: "The number is a landline and cannot receive SMS.", retryable: false },
  30007: { message: "The carrier filtered the message as spam.", retryable: false },
  30034: { message: "The sending number is not registered for A2P 10DLC.", retryable: false },
  63016: { message: "WhatsApp needs an approved template outside the 24-hour service window.", retryable: false },
  63036: { message: "The recipient is not reachable on WhatsApp.", retryable: false },
};

/** E.164, which is what Twilio requires and what the DB should already hold. */
export function toE164(phone: string, countryCode = "+91"): string | null {
  const raw = phone.trim().replace(/[\s()-]/g, "");
  if (/^\+[1-9]\d{7,14}$/.test(raw)) return raw;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const cc = countryCode.trim().replace(/\D/g, "");
  if (!cc) return null;
  // A number already carrying its country code must not get a second one.
  const local = digits.startsWith(cc) && digits.length > 10 ? digits.slice(cc.length) : digits;
  const candidate = `+${cc}${local}`;
  return /^\+[1-9]\d{7,14}$/.test(candidate) ? candidate : null;
}

export async function sendTwilioMessage(opts: {
  channel: TwilioChannel;
  to: string;
  body: string;
  config?: TwilioConfig | null;
  fetchImpl?: typeof fetch;
}): Promise<SendResult> {
  const config = opts.config ?? readTwilioConfig();
  if (!config) {
    return { ok: false, code: null, message: "Twilio is not configured on this deployment.", retryable: false };
  }

  const from = opts.channel === "whatsapp" ? config.whatsappFrom : config.smsFrom;
  if (!from) {
    return {
      ok: false,
      code: null,
      message: `No Twilio ${opts.channel === "whatsapp" ? "WhatsApp" : "SMS"} sender is configured.`,
      retryable: false,
    };
  }

  const prefix = opts.channel === "whatsapp" ? "whatsapp:" : "";
  const params = new URLSearchParams({
    To: `${prefix}${opts.to}`,
    From: `${prefix}${from}`,
    Body: opts.body,
  });

  // Only meaningful for Indian SMS, and only once DLT registration exists.
  if (opts.channel === "sms" && config.dltPeId) params.set("DltPeId", config.dltPeId);
  if (opts.channel === "sms" && config.dltTemplateId) params.set("DltTemplateId", config.dltTemplateId);

  const doFetch = opts.fetchImpl ?? fetch;

  try {
    const res = await doFetch(`${API}/Accounts/${config.accountSid}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${config.accountSid}:${config.authToken}`)}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
      signal: AbortSignal.timeout(10_000),
    });

    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;

    if (!res.ok) {
      const code = typeof json.code === "number" ? json.code : null;
      const known = code !== null ? ERRORS[code] : undefined;
      return {
        ok: false,
        code,
        message: known?.message ?? String(json.message ?? `Twilio returned HTTP ${res.status}.`),
        // A 5xx is Twilio's problem and worth retrying; a 4xx we do not
        // recognise is ours and is not.
        retryable: known?.retryable ?? res.status >= 500,
      };
    }

    return {
      ok: true,
      sid: String(json.sid ?? ""),
      // "queued"/"accepted" only means Twilio took it — NOT that it arrived.
      // Delivery is only known via a status callback.
      status: String(json.status ?? "queued"),
    };
  } catch {
    return { ok: false, code: null, message: "Could not reach Twilio.", retryable: true };
  }
}

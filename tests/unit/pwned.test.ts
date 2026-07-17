import { describe, it, expect } from "vitest";
import { findSuffix } from "@/lib/auth/pwned";

/**
 * The range-response parser, tested against fixtures rather than the live
 * corpus — a test that hit api.pwnedpasswords.com would be flaky and would put
 * CI on someone else's uptime.
 *
 * The fixture mirrors a real response for prefix 5BAA6 (the SHA-1 of
 * "password" is 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8), including the
 * zero-count decoys that HIBP returns when Add-Padding is requested.
 */
const BODY = [
  "003D68EB55068C33ACE09247EE4C639306B:3",
  "012C192B2F16F82EA0EB9EF18D9D539B0DD:1",
  "1E4C9B93F3F0682250B6CF8331B7EE68FD8:52372427", // "password"
  "1E5B9C1F1A3E6A0C7D8F9A0B1C2D3E4F5A6:0", // padding decoy
  "20597F5AC10A2F67701B4AD1D3A09F72250:3",
].join("\r\n");

describe("pwned range parsing", () => {
  it("finds a breached suffix and returns its count", () => {
    expect(findSuffix(BODY, "1E4C9B93F3F0682250B6CF8331B7EE68FD8")).toBe(52_372_427);
  });

  it("returns null when the suffix is absent", () => {
    expect(findSuffix(BODY, "FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF")).toBeNull();
  });

  it("treats a zero count as padding, not a hit", () => {
    // Requesting Add-Padding mixes in decoys with a count of 0. Reporting one as
    // a breach would refuse a perfectly good password.
    expect(findSuffix(BODY, "1E5B9C1F1A3E6A0C7D8F9A0B1C2D3E4F5A6")).toBeNull();
  });

  it("is case-insensitive about the suffix", () => {
    expect(findSuffix(BODY, "1e4c9b93f3f0682250b6cf8331b7ee68fd8".toUpperCase())).toBe(52_372_427);
  });

  it("survives a malformed or empty body instead of throwing", () => {
    expect(findSuffix("", "ABC")).toBeNull();
    expect(findSuffix("garbage-without-a-colon", "ABC")).toBeNull();
    expect(findSuffix("ABC:not-a-number", "ABC")).toBeNull();
  });

  it("handles LF-only line endings", () => {
    expect(findSuffix(BODY.replace(/\r/g, ""), "1E4C9B93F3F0682250B6CF8331B7EE68FD8")).toBe(52_372_427);
  });
});

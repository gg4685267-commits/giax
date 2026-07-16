import { describe, it, expect } from "vitest";
import { evaluatePassword, MIN_LENGTH, MAX_LENGTH } from "@/lib/auth/password";

describe("password policy", () => {
  it("rejects an empty password without throwing", () => {
    const v = evaluatePassword("");
    expect(v.acceptable).toBe(false);
    expect(v.strength).toBe("unusable");
    expect(v.score).toBe(0);
  });

  it("requires every character class and the length floor", () => {
    const v = evaluatePassword("alllowercaseletters");
    expect(v.acceptable).toBe(false);
    const failed = v.rules.filter((r) => !r.passed).map((r) => r.id);
    expect(failed).toContain("upper");
    expect(failed).toContain("number");
    expect(failed).toContain("symbol");
    expect(v.rules.find((r) => r.id === "length")?.passed).toBe(true);
  });

  it(`treats ${MIN_LENGTH} characters as the floor`, () => {
    expect(evaluatePassword("Ab1!" + "x".repeat(MIN_LENGTH - 5)).rules.find((r) => r.id === "length")?.passed).toBe(false);
    expect(evaluatePassword("Ab1!" + "x".repeat(MIN_LENGTH - 4)).rules.find((r) => r.id === "length")?.passed).toBe(true);
  });

  it("accepts a genuinely strong password", () => {
    const v = evaluatePassword("Vermilion-Cascade-7#Quartz");
    expect(v.acceptable).toBe(true);
    expect(v.warnings).toEqual([]);
    expect(["strong", "excellent"]).toContain(v.strength);
  });

  it("catches common passwords even when padded or leet-substituted", () => {
    for (const pw of ["P@ssw0rd123!", "Password2024!", "Adm1n!2024xyz"]) {
      const v = evaluatePassword(pw);
      expect(v.acceptable, `${pw} should be rejected`).toBe(false);
      expect(v.warnings.length).toBeGreaterThan(0);
    }
  });

  it("length alone never reads as strong", () => {
    // Passes every composition rule, but is a repeated pattern.
    const v = evaluatePassword("Ab1!Ab1!Ab1!Ab1!");
    expect(v.rules.every((r) => r.passed)).toBe(true);
    expect(v.acceptable).toBe(false);
    expect(v.strength).not.toBe("strong");
    expect(v.strength).not.toBe("excellent");
  });

  it("rejects keyboard walks and sequences", () => {
    expect(evaluatePassword("Qwertyuiop1!x").warnings.length).toBeGreaterThan(0);
    expect(evaluatePassword("Abcdefgh1234!").warnings.length).toBeGreaterThan(0);
  });

  it("rejects passwords built from the user's own details", () => {
    const ctx = { email: "gautam@example.com", fullName: "Gautam Garg", college: "Rajasthan Technical University" };
    const v = evaluatePassword("Gautam-Garg-99!x", ctx);
    expect(v.acceptable).toBe(false);
    expect(v.warnings.some((w) => w.includes("your own details"))).toBe(true);

    // The same password is fine for someone whose details it does not contain.
    expect(evaluatePassword("Gautam-Garg-99!x", { email: "someone-else@example.com" }).acceptable).toBe(true);
  });

  it("refuses passwords past the bcrypt truncation boundary", () => {
    const v = evaluatePassword("Vermilion-Cascade-7#Quartz".repeat(4));
    expect(v.acceptable).toBe(false);
    expect(v.warnings.some((w) => w.includes(String(MAX_LENGTH)))).toBe(true);
  });

  it("reports the breach check honestly rather than implying one ran", () => {
    expect(evaluatePassword("Vermilion-Cascade-7#Quartz").breachCheck).toBe("disabled");
    expect(
      evaluatePassword("Vermilion-Cascade-7#Quartz", {}, { breachProtectionEnabled: true }).breachCheck,
    ).toBe("server");
  });

  it("never claims a long crack time for a guessable password", () => {
    expect(evaluatePassword("P@ssw0rd123!").crackTime).toContain("guessing list");
    expect(evaluatePassword("123456789012").crackTime).toBe("instantly (it is on a guessing list)");
  });
});

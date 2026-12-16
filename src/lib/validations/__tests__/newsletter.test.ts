import { describe, expect, it } from "vitest";
import { newsletterSchema } from "../newsletter";

describe("newsletterSchema", () => {
  it("normalises the email (trim + lowercase)", () => {
    const result = newsletterSchema.parse({ email: "  Client@Example.COM ", locale: "fr" });
    expect(result.email).toBe("client@example.com");
    expect(result.locale).toBe("fr");
  });

  it("defaults the locale to Arabic", () => {
    expect(newsletterSchema.parse({ email: "a@b.co" }).locale).toBe("ar");
  });

  it.each(["", "not-an-email", "a@", "@b.co", "a b@c.com"])("rejects %j", (email) => {
    expect(newsletterSchema.safeParse({ email }).success).toBe(false);
  });

  it("rejects unknown locales", () => {
    expect(newsletterSchema.safeParse({ email: "a@b.co", locale: "de" }).success).toBe(false);
  });

  it("rejects absurdly long emails", () => {
    const email = `${"a".repeat(250)}@b.co`;
    expect(newsletterSchema.safeParse({ email }).success).toBe(false);
  });
});

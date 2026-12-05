import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const pages = [
  "../pages/SeoServices.tsx",
  "../pages/SocialMediaMarketing.tsx",
  "../pages/WebsiteDevelopment.tsx",
];

describe("sales email on service pages", () => {
  it.each(pages)("uses sales@ananyaseo.com on %s", (pagePath) => {
    const source = readFileSync(new URL(pagePath, import.meta.url), "utf8");

    expect(source).toContain("mailto:sales@ananyaseo.com");
    expect(source).toContain("Email: sales@ananyaseo.com");
    expect(source).not.toContain("anand@ananyaseo.com");
  });
});
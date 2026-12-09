import { describe, expect, it } from "vitest";
import { alternatePath, joinBase, langFromPath, localePath, stripBase, stripLocale } from "../../src/lib/paths";

const BASE = "/ransomware-via-vpn/";

describe("paths", () => {
  it("joins the deploy base without doubling slashes", () => {
    expect(joinBase(BASE, "/")).toBe("/ransomware-via-vpn/");
    expect(joinBase("/ransomware-via-vpn", "deep/")).toBe("/ransomware-via-vpn/deep/");
    expect(joinBase("/", "/ja/")).toBe("/ja/");
  });

  it("puts English at the root and Japanese under /ja/", () => {
    expect(localePath("en", "/", BASE)).toBe("/ransomware-via-vpn/");
    expect(localePath("ja", "/", BASE)).toBe("/ransomware-via-vpn/ja/");
    expect(localePath("ja", "/deep/after-the-door/", BASE)).toBe("/ransomware-via-vpn/ja/deep/after-the-door/");
  });

  it("strips base and locale", () => {
    expect(stripBase("/ransomware-via-vpn/ja/deep/", BASE)).toBe("/ja/deep/");
    expect(stripBase("/ransomware-via-vpn", BASE)).toBe("/");
    expect(stripBase("/other/", BASE)).toBe("/other/");
    expect(stripLocale("/ja/deep/")).toBe("/deep/");
    expect(stripLocale("/ja")).toBe("/");
    expect(stripLocale("/japan/")).toBe("/japan/");
  });

  it("detects the language from the path", () => {
    expect(langFromPath("/ja/")).toBe("ja");
    expect(langFromPath("/ja")).toBe("ja");
    expect(langFromPath("/japan/")).toBe("en");
    expect(langFromPath("/")).toBe("en");
  });

  it("links each page to its other-language twin", () => {
    expect(alternatePath("/ransomware-via-vpn/", BASE)).toEqual({ lang: "ja", href: "/ransomware-via-vpn/ja/" });
    expect(alternatePath("/ransomware-via-vpn/ja/deep/x/", BASE)).toEqual({
      lang: "en",
      href: "/ransomware-via-vpn/deep/x/",
    });
  });
});

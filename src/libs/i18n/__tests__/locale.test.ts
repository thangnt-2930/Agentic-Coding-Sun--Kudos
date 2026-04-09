import { describe, it, expect, beforeEach } from "vitest";
import { getLocale, setLocale } from "../locale";

describe("locale utility", () => {
  beforeEach(() => {
    Object.defineProperty(document, "cookie", {
      writable: true,
      value: "",
    });
  });

  it("returns 'vi' as default locale when no cookie is set", () => {
    expect(getLocale()).toBe("vi");
  });

  it("setLocale writes a cookie", () => {
    setLocale("en");
    expect(document.cookie).toContain("locale=en");
  });

  it("getLocale reads the locale from cookie", () => {
    document.cookie = "locale=en";
    expect(getLocale()).toBe("en");
  });

  it("returns default for invalid locale value", () => {
    document.cookie = "locale=fr";
    expect(getLocale()).toBe("vi");
  });
});

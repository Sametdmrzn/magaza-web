import { describe, it, expect } from "vitest";
import { fiyatFormatla, indirimliFiyat } from "./fiyat.js";

describe("fiyatFormatla", () => {
  it("sayının sonuna TL ekler", () => {
    expect(fiyatFormatla(25)).toBe("25 TL");
  });
});

describe("indirimliFiyat", () => {
  it("yüzde indirimi uygular", () => {
    expect(indirimliFiyat(200, 10)).toBe(180);
  });

  it("oran 0 ise fiyat değişmez", () => {
    expect(indirimliFiyat(200, 0)).toBe(200);
  });
});

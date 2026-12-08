import { describe, it, expect } from "vitest";
import { sepetAraToplam, sepetUrunSayisi } from "./sepet.js";

const sepet = [
  { id: "1", ad: "Kalem", fiyat: 25, adet: 2 },
  { id: "2", ad: "Defter", fiyat: 40, adet: 1 },
];

describe("sepetAraToplam", () => {
  it("fiyat x adet toplar", () => {
    expect(sepetAraToplam(sepet)).toBe(90);
  });

  it("boş sepet 0 döner", () => {
    expect(sepetAraToplam([])).toBe(0);
  });
});

describe("sepetUrunSayisi", () => {
  it("adetleri toplar", () => {
    expect(sepetUrunSayisi(sepet)).toBe(3);
  });
});

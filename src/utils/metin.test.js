import { describe, it, expect } from "vitest";
import { slugYap } from "./metin.js";

describe("slugYap", () => {
  it("Türkçe karakterleri ve boşlukları çevirir", () => {
    expect(slugYap("Masa Lambası")).toBe("masa-lambasi");
  });
});

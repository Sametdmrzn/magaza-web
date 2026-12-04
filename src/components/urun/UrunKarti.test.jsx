import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import UrunKarti from "./UrunKarti.jsx";

afterEach(cleanup);

const urun = { id: "1", ad: "Kalem", fiyat: 25, stok: 10, gorsel: "", etiketler: [] };

function ciz(props) {
  return render(
    <MemoryRouter>
      <UrunKarti urun={urun} onSepeteEkle={() => {}} {...props} />
    </MemoryRouter>
  );
}

describe("UrunKarti", () => {
  it("ürün adını gösterir", () => {
    ciz();
    expect(screen.getByText("Kalem")).toBeTruthy();
  });

  it("fiyatı TL ile gösterir", () => {
    ciz();
    expect(screen.getByText("25 TL")).toBeTruthy();
  });
});

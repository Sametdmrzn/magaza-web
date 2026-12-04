import UrunKarti from "./UrunKarti.jsx";
import { useSepet } from "../../context/SepetContext.jsx";

export default function UrunListesi({ urunler }) {
  const { ekle } = useSepet();

  if (urunler.length === 0) {
    return <p>Ürün bulunamadı.</p>;
  }

  return (
    <div className="urun-listesi">
      {urunler.map((urun) => (
        <UrunKarti key={urun.id} urun={urun} onSepeteEkle={ekle} />
      ))}
    </div>
  );
}

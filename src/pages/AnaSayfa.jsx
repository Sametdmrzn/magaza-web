import { useState } from "react";
import { useUrunler } from "../hooks/useUrunler.js";
import UrunListesi from "../components/urun/UrunListesi.jsx";
import KategoriFiltre from "../components/urun/KategoriFiltre.jsx";
import Yukleniyor from "../components/ortak/Yukleniyor.jsx";
import HataMesaji from "../components/ortak/HataMesaji.jsx";

export default function AnaSayfa() {
  const { urunler, yukleniyor, hata } = useUrunler();
  const [kategori, setKategori] = useState("");

  if (yukleniyor) return <Yukleniyor />;
  if (hata) return <HataMesaji mesaj={hata} />;

  const gosterilenler = kategori
    ? urunler.filter((urun) => urun.kategori === kategori)
    : urunler;

  return (
    <section>
      <h1>Ürünler</h1>
      <KategoriFiltre secili={kategori} onSec={setKategori} />
      <UrunListesi urunler={gosterilenler} />
    </section>
  );
}

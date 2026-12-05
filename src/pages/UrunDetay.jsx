import { useParams, Link } from "react-router-dom";
import { useUrun } from "../hooks/useUrun.js";
import { useSepet } from "../context/SepetContext.jsx";
import { fiyatFormatla } from "../utils/fiyat.js";
import Buton from "../components/ortak/Buton.jsx";
import Yukleniyor from "../components/ortak/Yukleniyor.jsx";
import HataMesaji from "../components/ortak/HataMesaji.jsx";

export default function UrunDetay() {
  const { id } = useParams();
  const { urun, yukleniyor, hata } = useUrun(id);
  const { ekle } = useSepet();

  if (yukleniyor) return <Yukleniyor />;
  if (hata) return <HataMesaji mesaj={hata} />;

  return (
    <section className="urun-detay">
      <Link to="/">← Ürünlere dön</Link>
      <img src={urun.gorsel} alt={urun.ad} />
      <h1>{urun.ad}</h1>
      <p>{urun.aciklama}</p>
      <p className="fiyat">{fiyatFormatla(urun.fiyat)}</p>
      <Buton onClick={() => ekle(urun)}>Sepete ekle</Buton>
    </section>
  );
}

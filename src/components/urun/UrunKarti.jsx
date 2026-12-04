import { Link } from "react-router-dom";
import Buton from "../ortak/Buton.jsx";
import { fiyatFormatla } from "../../utils/fiyat.js";

// Props: urun = { id, ad, fiyat, stok, gorsel, etiketler }, onSepeteEkle = fonksiyon
export default function UrunKarti({ urun, onSepeteEkle }) {
  return (
    <article className="urun-karti">
      <Link to={`/urun/${urun.id}`}>
        <img src={urun.gorsel} alt={urun.ad} />
        <h3>{urun.ad}</h3>
      </Link>
      <p className="fiyat">{fiyatFormatla(urun.fiyat)}</p>
      <Buton onClick={() => onSepeteEkle(urun)}>Sepete ekle</Buton>
    </article>
  );
}

import { useSepet } from "../../context/SepetContext.jsx";
import { fiyatFormatla } from "../../utils/fiyat.js";
import Buton from "../ortak/Buton.jsx";

export default function SepetSatiri({ satir }) {
  const { cikar, adetGuncelle } = useSepet();

  return (
    <li className="sepet-satiri">
      <span>{satir.ad}</span>
      <input
        type="number"
        min="1"
        value={satir.adet}
        onChange={(e) => adetGuncelle(satir.id, Number(e.target.value))}
      />
      <span>{fiyatFormatla(satir.fiyat * satir.adet)}</span>
      <Buton variant="tehlike" onClick={() => cikar(satir.id)}>
        Sil
      </Buton>
    </li>
  );
}

import { sepetAraToplam } from "../../utils/sepet.js";
import { fiyatFormatla } from "../../utils/fiyat.js";
import { KARGO_UCRETI } from "../../constants/index.js";

export default function SepetOzeti({ sepet }) {
  const araToplam = sepetAraToplam(sepet);
  const kargo = araToplam >= 300 ? 0 : KARGO_UCRETI;
  const genelToplam = araToplam + kargo;

  return (
    <div className="sepet-ozeti">
      <p>Ara toplam: {fiyatFormatla(araToplam)}</p>
      <p>Kargo: {kargo === 0 ? "Ücretsiz" : fiyatFormatla(kargo)}</p>
      <p className="genel-toplam">Toplam: {fiyatFormatla(genelToplam)}</p>
    </div>
  );
}

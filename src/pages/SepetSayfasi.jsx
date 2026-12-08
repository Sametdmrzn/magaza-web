import { Link } from "react-router-dom";
import { useSepet } from "../context/SepetContext.jsx";
import SepetSatiri from "../components/sepet/SepetSatiri.jsx";
import SepetOzeti from "../components/sepet/SepetOzeti.jsx";
import Buton from "../components/ortak/Buton.jsx";

export default function SepetSayfasi() {
  const { sepet, temizle } = useSepet();

  if (sepet.length === 0) {
    return (
      <section>
        <h1>Sepet</h1>
        <p>Sepetin boş. <Link to="/">Alışverişe başla</Link></p>
      </section>
    );
  }

  return (
    <section>
      <h1>Sepet</h1>
      <ul className="sepet-listesi">
        {sepet.map((satir) => (
          <SepetSatiri key={satir.id} satir={satir} />
        ))}
      </ul>
      <SepetOzeti sepet={sepet} />
      <Buton variant="ikincil" onClick={temizle}>Sepeti temizle</Buton>
    </section>
  );
}

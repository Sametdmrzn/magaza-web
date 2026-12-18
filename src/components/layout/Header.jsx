import { Link } from "react-router-dom";
import { useSepet } from "../../context/SepetContext.jsx";
import { sepetUrunSayisi } from "../../utils/sepet.js";

export default function Header() {
  const { sepet } = useSepet();

  return (
    <header className="header">
      <Link to="/" className="logo">
        Mini Mağaza
      </Link>
      <nav>
        <Link to="/sepet" className="sepet-link">
          Sepet ({sepetUrunSayisi(sepet)})
        </Link>
      </nav>
    </header>
  );
}

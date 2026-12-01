import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import AnaSayfa from "./pages/AnaSayfa.jsx";
import UrunDetay from "./pages/UrunDetay.jsx";
import SepetSayfasi from "./pages/SepetSayfasi.jsx";
import BulunamadiSayfasi from "./pages/BulunamadiSayfasi.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<AnaSayfa />} />
        <Route path="/urun/:id" element={<UrunDetay />} />
        <Route path="/sepet" element={<SepetSayfasi />} />
        <Route path="*" element={<BulunamadiSayfasi />} />
      </Route>
    </Routes>
  );
}

import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Layout() {
  return (
    <div className="sayfa">
      <Header />
      <main className="icerik">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

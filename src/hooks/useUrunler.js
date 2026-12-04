import { useEffect, useState } from "react";
import { getUrunler } from "../services/api.js";

// Ürün listesini API'den çeker. { urunler, yukleniyor, hata } döner.
export function useUrunler() {
  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    getUrunler()
      .then((veri) => setUrunler(veri))
      .catch((err) => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, []);

  return { urunler, yukleniyor, hata };
}

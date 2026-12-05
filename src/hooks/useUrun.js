import { useEffect, useState } from "react";
import { getUrun } from "../services/api.js";

// Tek bir ürünü id ile çeker.
export function useUrun(id) {
  const [urun, setUrun] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    getUrun(id)
      .then((veri) => setUrun(veri))
      .catch((err) => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, [id]);

  return { urun, yukleniyor, hata };
}

// Sepet durumu tüm uygulamada buradan yönetilir.
// Bileşenler: const { sepet, ekle, cikar, adetGuncelle, temizle } = useSepet();
import { createContext, useContext, useEffect, useReducer } from "react";
import { SEPET_STORAGE_KEY } from "../constants/index.js";

const SepetContext = createContext(null);

function sepetReducer(sepet, islem) {
  switch (islem.tip) {
    case "EKLE": {
      const mevcut = sepet.find((satir) => satir.id === islem.urun.id);
      if (mevcut) {
        return sepet.map((satir) =>
          satir.id === islem.urun.id ? { ...satir, adet: satir.adet + 1 } : satir
        );
      }
      return [...sepet, { id: islem.urun.id, ad: islem.urun.ad, fiyat: islem.urun.fiyat, adet: 1 }];
    }
    case "CIKAR":
      return sepet.filter((satir) => satir.id !== islem.id);
    case "ADET_GUNCELLE":
      return sepet.map((satir) =>
        satir.id === islem.id ? { ...satir, adet: islem.adet } : satir
      );
    case "TEMIZLE":
      return [];
    default:
      return sepet;
  }
}

function baslangicSepeti() {
  const kayitli = localStorage.getItem(SEPET_STORAGE_KEY);
  return kayitli ? JSON.parse(kayitli) : [];
}

export function SepetProvider({ children }) {
  const [sepet, dispatch] = useReducer(sepetReducer, [], baslangicSepeti);

  useEffect(() => {
    localStorage.setItem(SEPET_STORAGE_KEY, JSON.stringify(sepet));
  }, [sepet]);

  const deger = {
    sepet,
    ekle: (urun) => dispatch({ tip: "EKLE", urun }),
    cikar: (id) => dispatch({ tip: "CIKAR", id }),
    adetGuncelle: (id, adet) => dispatch({ tip: "ADET_GUNCELLE", id, adet }),
    temizle: () => dispatch({ tip: "TEMIZLE" }),
  };

  return <SepetContext.Provider value={deger}>{children}</SepetContext.Provider>;
}

export function useSepet() {
  const context = useContext(SepetContext);
  if (!context) {
    throw new Error("useSepet, SepetProvider içinde kullanılmalı");
  }
  return context;
}

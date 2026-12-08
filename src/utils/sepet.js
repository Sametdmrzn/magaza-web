// Sepetle ilgili saf hesaplamalar. Burada React yok, sadece JS.
// Sepet satırı şekli: { id, ad, fiyat, adet }

export function sepetAraToplam(sepet) {
  let toplam = 0;
  for (const satir of sepet) {
    toplam = toplam + satir.fiyat * satir.adet;
  }
  return toplam;
}

export function sepetUrunSayisi(sepet) {
  let sayi = 0;
  for (const satir of sepet) {
    sayi = sayi + satir.adet;
  }
  return sayi;
}

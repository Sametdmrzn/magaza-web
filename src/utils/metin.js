// Metin yardımcıları.

// "Masa Lambası" -> "masa-lambasi"  (URL için)
export function slugYap(metin) {
  return metin
    .toLowerCase()
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replaceAll(" ", "-");
}

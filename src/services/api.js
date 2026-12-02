// Backend ile konuşan TEK yer. Bileşenler fetch'i doğrudan çağırmaz, buradaki fonksiyonları kullanır.
import { API_URL } from "../constants/index.js";

async function istek(yol, ayarlar = {}) {
  const cevap = await fetch(`${API_URL}${yol}`, {
    headers: { "Content-Type": "application/json" },
    ...ayarlar,
  });
  if (!cevap.ok) {
    throw new Error(`API hatası: ${cevap.status}`);
  }
  return cevap.json();
}

export function getUrunler() {
  return istek("/urunler");
}

export function getUrun(id) {
  return istek(`/urunler/${id}`);
}

export function getKategoriler() {
  return istek("/kategoriler");
}

export function getKuponlar() {
  return istek("/kuponlar");
}

export function siparisOlustur(siparis) {
  return istek("/siparisler", { method: "POST", body: JSON.stringify(siparis) });
}

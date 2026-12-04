import { PARA_BIRIMI } from "../constants/index.js";

// 25 -> "25 TL"
// TODO: binlik ayraç yok (1250 -> "1250 TL", olması gereken "1.250 TL")
export function fiyatFormatla(fiyat) {
  return `${fiyat} ${PARA_BIRIMI}`;
}

// indirimliFiyat(200, 10) -> 180
export function indirimliFiyat(fiyat, oran) {
  return fiyat - (fiyat * oran) / 100;
}

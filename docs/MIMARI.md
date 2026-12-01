# Mimari

```
src/
  main.jsx            Giriş noktası. Router + SepetProvider sarar.
  App.jsx             Rotalar (hangi URL hangi sayfa).
  pages/              Sayfalar. Bir URL = bir sayfa.
  components/
    layout/           Header, Footer, Layout (her sayfada görünen iskelet)
    urun/             Ürünle ilgili bileşenler
    sepet/            Sepetle ilgili bileşenler
    ortak/            Her yerde kullanılan küçük parçalar (Buton, Yukleniyor...)
  context/            Global durum (SepetContext)
  hooks/              Veri çeken / tekrar kullanılan mantık (useUrunler...)
  services/api.js     Backend ile konuşan tek dosya
  utils/              Saf JS fonksiyonları (React yok) + testleri
  constants/          Sabitler
  styles/             CSS
```

## Veri akışı

```
db.json --(json-server)--> services/api.js --> hooks/useUrunler --> pages/AnaSayfa --> components/urun/...
```

## API (json-server, http://localhost:3001)

| Uç | Döner |
|---|---|
| GET /urunler | `[{ id, ad, fiyat, stok, kategori, etiketler, gorsel, aciklama }]` |
| GET /urunler/:id | tek ürün |
| GET /kategoriler | `[{ id, ad, slug }]` |
| GET /kuponlar | `[{ id, kod, oran, aktif }]` |
| POST /siparisler | sipariş kaydeder |

Not: `id` değerleri **string** (`"1"`), sayı değil.

# magaza-web

Mini Mağaza'nın web arayüzü. React + Vite.

## Kurulum

```bash
npm install
cp .env.example .env
```

## Çalıştırma (2 terminal)

```bash
npm run api   # sahte backend  -> http://localhost:3001
npm run dev   # web arayüzü    -> http://localhost:5173
```

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run api` | json-server ile sahte API (`db.json`) |
| `npm test` | Vitest testleri |
| `npm run lint` | ESLint kod kontrolü |

## Klasör yapısı

Ayrıntı: [docs/MIMARI.md](docs/MIMARI.md). Katkı kuralları: [CONTRIBUTING.md](CONTRIBUTING.md).

# Katkı kuralları

## Akış

1. Issue'yu kendine ata (GitHub'da "Assignees").
2. `main`'den güncel dal aç: `git switch main && git pull && git switch -c <dal-adi>`
3. Kodla. Commit at. `git push -u origin <dal-adi>`
4. PR aç. Şablonu doldur. Açıklamaya `Closes #<issue-no>` yaz.
5. CI yeşil + en az 1 onay (approve) gelmeden merge yok.
6. Merge yöntemi: **Squash and merge**. Sonra dalı sil.

## Dal adları

```
feature/<issue-no>-kisa-aciklama    yeni özellik      feature/12-kupon-kodu
fix/<issue-no>-kisa-aciklama        hata düzeltme     fix/3-baslik-yazim-hatasi
refactor/<issue-no>-kisa-aciklama   iyileştirme
hotfix/<issue-no>-kisa-aciklama     canlıda acil hata
```

## Commit mesajı (Conventional Commits)

```
feat: kupon kodu alanı eklendi
fix: başlıktaki yazım hatası düzeltildi
refactor: kargo eşiği sabite taşındı
test: fiyatFormatla için test eklendi
docs: README güncellendi
chore: paketler güncellendi
```

## Kod kuralları

- `==` yasak, `===` kullan (ESLint yakalar).
- `fetch` sadece `src/services/api.js` içinde.
- Tekrar eden sayı/metin `src/constants/` içine.
- Saf hesaplama `src/utils/` içine, testiyle birlikte (`*.test.js`).
- Yeni fonksiyon = yeni test.

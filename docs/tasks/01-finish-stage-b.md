# 01. Mərhələ (b): testlər və təhvil

Branch: `feat/stage-b-tours-admin` (artıq var).

## Hazır olan
- Miqrasiyalar: rollar, turlar, xəbər/info/məzənnə, audit, saxlama funksiyaları, şəkil anbarı.
- 18 pgTAP təhlükəsizlik testi keçir.
- Açıq səhifələr bazadan oxuyur; admin panel yazılıb (`/admin`).
- lint, tip yoxlaması, 4 vahid testi və build keçir.

## Hələ yoxlanılmayıb
- Admin paneldə giriş, yadda saxlama, redaktə, silmə **brauzerdə heç sınanmayıb**.
- Şəkil yükləmə sınanmayıb; Storage-dəki şəkillərin saytda göründüyü gözlə yoxlanılmayıb.
- Brauzer testləri (`tests/e2e`) bazaya keçiddən sonra işə salınmayıb.

## Ediləcək
1. `npm run db:reset`, sonra `npm run test:e2e`; sınan testləri düzəlt.
2. Admin üçün brauzer testi: giriş → tur yarat → şəkil yüklə → kataloqda gör → redaktə → sil. Müştəri hesabı panelə girə bilməməlidir. Test istifadəçilərini `scripts/create-user.mjs` ilə yarat, parolu koda yazma (test zamanı təsadüfi yarat).
3. Vahid testləri: `parseTour`, `parseNews`, `slugify`, `localize`.
4. Mobil və desktop ekran görüntüləri ilə admin paneli və açıq səhifələri yoxla.
5. README-yə lokal baza qurulmasını yaz; `docs/PLAN.md` sxemini faktiki sxemə uyğunlaşdır (`exchange_rates`).

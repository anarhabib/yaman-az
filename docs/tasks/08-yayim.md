# 08. Canlıya çıxarmaq

Hər addımdan əvvəl sifarişçidən təsdiq al: bunlar xarici xidmətlərdir və bəziləri pulludur.

## Ediləcək
- Supabase layihəsi, miqrasiyalar (seed **işlədilmir**), ilk admin, SMTP.
- Supabase Auth ayarları lokal faylla getmir, paneldə yazılır: Site URL = canlı domen, e-poçt təsdiqi açıq, parol ən azı 8 simvol, `supabase/templates/` şablonları (təsdiq və bərpa).
- Giriş sorğuları saytın serverindən gedir, ona görə Supabase-in IP üzrə limitləri bütün müştərilər üçün ortaqdır: limitləri yoxla, qeydiyyata spam qoruması (captcha) əlavə etməyi qiymətləndir.
- Vercel: layihə, mühit dəyişənləri, domen.
- `next.config.ts`: Storage ünvanı canlı layihəyə uyğun olmalıdır.
- Köhnə sayt ünvanlarından yönləndirmə, favicon, sitemap, meta.
- Real turlar, şəkillər (nümunə şəkillər və `photo-credits.json` silinir), əlaqə məlumatlarının təsdiqi.
- Təhlükəsizlik yoxlaması (`/security-review`), ehtiyat nüsxə qaydası.

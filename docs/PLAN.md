# Yaman Shop & Travel: yeni sayt planı

Status: **təsdiq edilib (2026-12-08)**, 9-cu bölmədəki təkliflər qəbul olunub.

## 1. İş qaydaları (sifarişçinin tələbi)

- Ünsiyyət Azərbaycan dilində.
- Mərhələlərlə qurulur, hər mərhələdən sonra testlər işə salınır. Bonus məntiqi üçün test mütləqdir.
- Gizli açarlar yalnız `.env` faylında (git-ə düşmür; nümunə üçün `.env.example`). Vercel-də eyni dəyərlər layihə ayarlarına yazılır.
- Test üçün uydurma nümunə turlar.
- Onlayn ödəniş hələ yoxdur, arxitektura buna hazır olur.

## 2. Stack və qərarlar

| Sahə | Seçim |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript strict), server render. Statik export yox |
| Stil | Tailwind CSS 4 (`@theme` token-ləri), shadcn/ui (Radix), mobile-first |
| Backend | Supabase: Postgres, Auth, Storage, RLS |
| Dillər | next-intl 4: `az` (əsas, ünvanda prefikssiz), `ru`, `en`. Admin və tərəfdaş panelləri də üç dildədir: dil `panel-locale` cookie-sində saxlanır, ilkin dil `az`. Panelə daxil edilən məzmun tərcümə olunmur, yalnız interfeys dili dəyişir |
| Routing | Tək `src/proxy.ts`: dil yönləndirməsi və Supabase sessiya yenilənməsi |
| Test | Vitest, pgTAP (DB qaydaları), paralel sorğu testi, Playwright (əsas axınlar) |
| Hosting | Vercel |

Rənglər (01a, sifarişçinin referansı üzrə): lime (hərəkət düymələri), tünd şam yaşılı (mətn və tünd panellər), açıq adaçayı (fon). Loqo firuzəyi qalır, tünd şüşə paneldə ağ göstərilir. Dizayn qaydaları: `docs/DESIGN.md`.

Skillərin istifadəsi:
- `readable-code-style`: bütün TS/JS kodu (fayl ≤200, funksiya ≤30 sətir). Avtomatik generasiya olunan Supabase tipləri və shadcn komponentləri (`src/components/ui/`) istisnadır.
- `design-taste-frontend`: yalnız açıq səhifələr üçün dizayn prinsipləri və lisenziyalı şəkil axtarışı. Onun öz CSS dəsti və avtomatik yoxlaması istifadə olunmur, çünki stack Tailwind-dir. Əvəzinə Playwright testləri var.
- `ui-ux-pro-max`: kabinet, panellər, formalar və accessibility üçün arayış.
- `modern-web-guidance`, `design-motion-principles`: HTML/CSS və animasiya.

## 3. Səhifələr

| Zona | Yollar |
|---|---|
| Açıq | `/[locale]`, `/tours`, `/tours/[slug]`, `/news`, `/news/[slug]`, `/info`, `/contact` |
| Hesab | `/login`, `/register`, `/confirm`, `/forgot-password`, `/new-password`, `/account` (profil, sifarişlər, bonus, tarixçə, QR) |
| Tərəfdaş | `/partner` (QR oxutma, məbləğ, kod, hesabat) |
| Admin | `/admin` (turlar, xəbərlər, info, sifarişlər, müştərilər, tərəfdaşlar, bonus qaydaları, əl ilə düzəliş, audit) |

## 4. Qovluq strukturu

```
src/app/            səhifələr: (public), (account), admin, partner
src/features/       tours, news, orders, bonus, partners, auth
src/components/ui/  ortaq komponentlər
src/lib/supabase/   server və brauzer klientləri
src/utils/          köməkçilər
src/types/          tiplər
messages/           az.json, ru.json, en.json, admin.*.json, partner.*.json
supabase/migrations/  sxem və funksiyalar
supabase/tests/       pgTAP testləri
tests/              Vitest, paralel xərcləmə, Playwright
```

## 5. Verilənlər bazası sxemi

Pul sahələri `numeric(12,2)`. Bütün cədvəllərdə RLS var. `profiles`, `user_roles`, "Məzmun" cədvəlləri və `admin_audit_log` miqrasiyalarla yaradılıb; bonus cədvəlləri, `customer_qr` və tərəfdaş cədvəlləri də miqrasiyalarla yaradılıb.

### İstifadəçilər

| Cədvəl | Əsas sahələr |
|---|---|
| `profiles` | id (= auth.users), full_name, phone, locale |
| `user_roles` | user_id, role: customer / partner / manager / admin |
| `customer_qr` | user_id (unikal), token (təsadüfi, 48 hex simvol, yenilənə bilir), created_at, renewed_at. QR-ın içində token olan link durur (ünvan müştərinin açdığı saytdan götürülür). Cədvəli yalnız server açarı oxuyur, müştəri tokeni `get_customer_qr` / `renew_customer_qr` ilə alır |

Rol ayrıca cədvəldədir ki, istifadəçi öz profilini dəyişəndə rolunu dəyişə bilməsin.

### Məzmun

| Cədvəl | Əsas sahələr |
|---|---|
| `countries` | code (açar), region: azerbaijan / turkey / world. Ölkə adı kodda `Intl` ilə yaranır |
| `tours` | slug, country_code, hotel_name, hotel_stars, status: draft / published, is_featured |
| `tour_translations` | tour_id, locale, title, summary, included[], excluded[] |
| `tour_departures` | tour_id, start_date, end_date, price, currency |
| `tour_images` | tour_id, path, sort_order |
| `news`, `news_translations` | slug, image_path, published_at, status; locale, title, body |
| `info_pages`, `info_page_translations` | slug, sort_order, status; locale, title, body |
| `exchange_rates` | currency: USD / EUR (açar), rate_to_azn, updated_at. Kataloqun qiymət filtri üçün |

Şəkillər Storage-də `tour-images` anbarındadır (açıq oxunur, yalnız işçi yazır; JPG/PNG/WebP, 5 MB). Tur, xəbər və info səhifəsi `save_tour`, `save_news`, `save_info_page` funksiyaları ilə bir tranzaksiyada yadda saxlanır.

Vaxtı keçmiş turlar silinmir. Açıq sorğular yalnız gələcək tarixi olan, dərc edilmiş turları qaytarır (vaxt zonası `Asia/Baku`).

### Sifarişlər

| Cədvəl | Əsas sahələr |
|---|---|
| `orders` | customer_id (boş ola bilər), contact_name, phone, email, departure_id, persons, status: new / confirmed / completed / cancelled, currency, subtotal, exchange_rate, subtotal_azn, bonus_applied, amount_due, payment_status, idempotency_key (unikal), client_hash, tour_titles, start_date, end_date |
| `order_status_history` | order_id, from_status, to_status, actor_id |
| `payments` | order_id, provider, provider_ref (unikal), amount, status. Hələlik boş |

Sifarişi `create_order` funksiyası yaradır. Onu yalnız Next.js serveri gizli açarla çağıra bilir. Qiymət və valyuta tarixdən (`departure_id`) götürülür. Spam qoruması: gizli sahə, saatda bir ziyarətçidən 10 və bir əlaqə vasitəsindən (telefon, yoxdursa e-poçt) 5 sifariş. Eyni ziyarətçinin eyni sifarişi 2 dəqiqə içində təkrar gəlsə, yenisi yaranmır. Ziyarətçinin IP ünvanı saxlanmır, yalnız açarlı hash-i (`client_hash`). Telefon və e-poçtdan ən azı biri tələb olunur (`phone` boş ola bilər).

Turun adı və tarixləri sifarişin özündə də saxlanır, çünki müştəri keçmiş tarixləri oxuya bilmir. Sifarişi olan tarix və tur silinmir.

Status yalnız `confirm_order`, `complete_order`, `cancel_order` funksiyaları ilə dəyişir: new → confirmed → completed. Ləğv son haldır, tamamlanmış sifariş də ləğv oluna bilər (9-cu bölmə, 4). Xarici valyutada menecer təsdiq zamanı məzənnəni yazır, sonra o dəyişmir. Rolu yalnız admin dəyişir, öz rolunu isə heç kim.

### Bonus

| Cədvəl | Əsas sahələr |
|---|---|
| `bonus_rules` | earn_percent, max_spend_percent, valid_months, effective_from, created_by. Yalnız yeni sətir əlavə olunur |
| `bonus_accounts` | user_id. Balans saxlamır, yalnız tranzaksiyada kilidləmək üçündür |
| `bonus_ledger` | user_id, type: earn / spend / refund / expire / clawback / adjust, amount (işarəli), expires_at, order_id, redemption_id, reason, actor_id, idempotency_key (unikal) |
| `bonus_lot_consumptions` | ledger_id, lot_id, amount (işarəli): hansı xərc hansı bonusdan çıxıb |

Görünüşlər (`security_invoker`): `bonus_lots` (hər bonusun qalığı və bitmə tarixi), `bonus_balances` (ledger-dən hesablanır).

Qəbul edilmiş təfərrüatlar (05):
- Müsbət sətir (earn, refund, müsbət adjust) "bonus"dur və öz bitmə tarixi var; mənfi sətir hansı bonusdan nə çıxdığını `bonus_lot_consumptions`-da yazır. `bonus_ledger.rule_id` qazanmada hansı qaydanın işlədiyini göstərir.
- Ləğvdə xərclənmiş bonus **yeni bonus sətirləri** kimi qayıdır (hər mənbə bonus üçün bir sətir): bitmə tarixi gələcəkdədirsə saxlanır, keçibsə +30 gün.
- Geri alınanda (clawback) bonusdan birinci bitən çıxılır. Əgər bonus çatmırsa, çatmayan hissə borc qalır və sonradan gələn hər yeni bonus əvvəlcə borcu örtür; borc ilə xərclənə bilən bonus eyni anda olmur. Qazanılmış bonusun artıq bitmiş (yandırılmış və ya yandırılmamış) hissəsi geri alınmır, çünki müştəri onu onsuz da itirib; geri alma sətri bunu `reason = 'expired_part_not_taken'` ilə qeyd edir (hamısı bitibsə, məbləği 0 olan sətir yazılır).
- `bonus_balances.balance` vaxtı keçmiş bonusu saymır (cron işləməmiş olsa da) və mənfi ola bilər.
- `apply_order_bonus`-u menecer, admin və ya sifarişin öz sahibi olan müştəri çağırır (server giriş etmiş istifadəçinin id-sini `actor` kimi verir); sifariş `new` və ya `confirmed`, hesabı olan müştəri, bir sifarişə bir dəfə; `adjust_bonus` yalnız admin (səbəb və `request_key` məcburidir).
- Bonus tarixçəsi və ya sifarişi olan müştəri silinmir, admin onu deaktiv edir (`profiles.is_active`, `set_customer_active`): giriş bağlanır, sessiyalar silinir, tarixçə qalır, geri aktiv etmək olar. Müştəri siyahısında "yalnız aktivlər" süzgəci var. `expire_bonuses` hər gün 00:05-də (Bakı) pg_cron ilə işləyir.

### Tərəfdaşlar

| Cədvəl | Əsas sahələr |
|---|---|
| `partners` | name, type: hotel / restaurant / shop, reimbursement_percent, is_active |
| `partner_members` | user_id (açar: işçi bir tərəfdaşa aiddir), partner_id |
| `redemption_requests` | partner_id, customer_id, created_by, amount, code_hash (duzlu), code_shown_at, expires_at, attempts (≤5), status: pending / confirmed / cancelled / expired / locked, reimbursement_percent (sorğu yaranan anın), idempotency_key (unikal), confirmed_at |
| `admin_audit_log` | actor_id, action, entity, entity_id, before, after. Yalnız əlavə olunur |

Aylıq hesabat təsdiqlənmiş `redemption_requests` əsasında görünüş və CSV ixracıdır.

## 6. Bonus məntiqi və təhlükəsizlik

- Ledger, consumptions və audit log üzərində UPDATE/DELETE **trigger ilə** bloklanır (service role RLS-i keçdiyi üçün RLS kifayət deyil).
- Bütün dəyişikliklər Postgres funksiyaları ilə, bir tranzaksiyada: `complete_order`, `apply_order_bonus`, `cancel_order`, `create_redemption`, `confirm_redemption`, `adjust_bonus`, `expire_bonuses`.
- Bu funksiyaları brauzerdən çağırmaq olmur: yalnız Next.js serveri çağırır, funksiya isə icraçının rolunu yenidən yoxlayır.
- İkiqat xərcləmə: əvvəlcə `bonus_accounts` sətri `FOR UPDATE` ilə kilidlənir.
- Təkrar sorğu: unikal açarlar (bir sifarişə bir earn, bir redemption-a bir spend).
- FIFO: ən tez bitən bonus birinci xərclənir. Vaxtı keçmiş bonus, gündəlik cron hələ işləməyibsə də, xərclənmir.
- Faiz dəyişəndə keçmiş yazılar dəyişmir.

### Tərəfdaşda xərcləmə axını

1. Tərəfdaş müştərinin QR-ını oxudur. QR-ın içində `/partner?code=TOKEN` linki var: telefonun adi kamerası da paneli açır, giriş etməyibsə girişdən sonra müştəri avtomatik tapılır. Panelin skaneri və əllə yazma həm linki, həm də köhnə çılpaq tokeni qəbul edir. QR tək başına heç nə xərcləməyə imkan vermir.
2. Məbləği yazır, 5 dəqiqəlik sorğu yaranır.
3. Müştəri kabinetində sorğunu və məbləği görür, "Kodu göstər" basır. Kod bir dəfə göstərilir, bazada yalnız hash saxlanır.
4. Müştəri kodu deyir, tərəfdaş daxil edir. Maksimum 5 cəhd.
5. Bonus silinir, hər iki tərəf nəticəni görür.

## 7. Mərhələlər

| Mərhələ | İşlər | Yoxlama |
|---|---|---|
| (a) Layihə və dizayn | git, Next.js, Tailwind, next-intl, ESLint/Prettier, dizayn token-ləri, açıq səhifələr nümunə turlarla | lint, tip yoxlaması, build, mobil yoxlama |
| (b) Turlar və admin | Supabase sxemi, RLS, rollar, admin giriş, tur və xəbər idarəsi, kataloq filtrləri, audit log | RLS testləri, vaxtı keçmiş tur testi |
| (c) Hesablar və sifarişlər | qeydiyyat, kabinet, sifariş forması (spam qoruması ilə), WhatsApp, sifariş statusları | giriş icazəsi və sifariş testləri |
| (d) Bonus və tərəfdaş | ledger, funksiyalar, QR, tərəfdaş paneli, hesabat, əl ilə düzəliş, cron | FIFO, bitmə, ləğv, ikiqat xərcləmə, paralel sorğu testləri |

Sxem (b)-dən başlayaraq mərhələ-mərhələ miqrasiyalarla yaradılır.

## 8. Test mühiti

Tövsiyə: **lokal Supabase** (`npx supabase`, Docker Desktop). Pulsuzdur və real Postgres-də test imkanı verir. Docker quraşdırılıb, amma hazırda işləmir; (b) mərhələsindən əvvəl açılmalıdır. Canlı Supabase layihəsi yalnız yayım üçün lazımdır.

## 9. Açıq suallar (təklif olunan cavablarla)

| # | Sual | Təklif |
|---|---|---|
| 1 | Qiymətlər EUR/USD ola bilər? Bonus necə hesablanır? | Hə. Menecer sifarişi təsdiqləyəndə AZN məzənnəsini yazır, bonus AZN üzərindən |
| 2 | 3% tam məbləğdən, yoxsa bonusla ödənən hissə çıxılmaqla? | Yalnız pulla ödənən hissədən |
| 3 | Bir turu tam bonusla ödəmək olar? Limit? | Limit admin ayarıdır, başlanğıc 100% |
| 4 | Tamamlanmış sifariş ləğv olunsa, qazanılmış bonus geri alınır? Artıq xərclənibsə? | Geri alınır; balans mənfi ola bilər, sonrakı bonuslar borcu örtür |
| 5 | Ləğvdə qaytarılan xərclənmiş bonusun vaxtı artıq keçibsə? | Əvvəlki bitmə tarixi qalır, keçibsə 30 gün əlavə verilir |
| 6 | Təsdiq kodu müştəriyə necə çatır? | Kabinetdə göstərilir (email/SMS xərci yoxdur) |
| 7 | Tərəfdaşa xərclənən bonusun neçə faizi ödənilir? | Hər tərəfdaş üçün ayrıca, başlanğıc 100% |
| 8 | Tur nə vaxt gizlənsin: başlama, yoxsa bitmə tarixində? | Başlama tarixi keçəndə |
| 9 | Qeydiyyatsız sifariş olar? | Hə. Bonus üçün hesab lazımdır; təsdiqlənmiş email ilə sifariş hesaba bağlanır |
| 10 | "Shop" nədir? Mağaza bölməsi lazımdır? | Hazırda yoxdur, yalnız brend adıdır |

## 10. Səndən lazım olanlar

- Loqo (yaxşı keyfiyyətdə) və varsa şəkillər.
- Əlaqə məlumatlarının təsdiqi. Köhnə saytda: +994 55 213 88 97, info@yaman.az, Bakı, Şərifzadə 16.
- Köhnə saytın ünvanları yeni səhifələrə yönləndirilsin? (SEO üçün, aşağı prioritet)

## 11. Git iş qaydası

- Repo: https://github.com/anarhabib/yaman-az
- Hər iş ayrıca branch-də görülür və PR ilə `main`-ə birləşir.
- Commit, push və PR-dan əvvəl sifarişçidən təsdiq alınır.

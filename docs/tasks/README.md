# Tapşırıqlar

Hər tapşırıq ayrı sessiyada görülür. Yeni sessiyada belə yaz:

> `docs/tasks/01-finish-stage-b.md` tapşırığını et

| # | Fayl | Mərhələ | Status |
|---|---|---|---|
| 01 | [01-finish-stage-b.md](01-finish-stage-b.md) | (b) turlar və admin: testlər və təhvil | hazır (2026-12-08) |
| 01a | [01a-design.md](01a-design.md) | dizaynın yenilənməsi (shadcn/ui, animasiyalar) | hazır (2026-12-08) |
| 02 | [02-accounts.md](02-accounts.md) | (c) qeydiyyat, giriş, profil | hazır (2026-12-08) |
| 03 | [03-orders.md](03-orders.md) | (c) sifarişin bazaya yazılması | hazır (2026-12-09) |
| 04 | [04-admin-orders.md](04-admin-orders.md) | (c) admin: sifarişlər və müştərilər | hazır (2026-12-09) |
| 05 | [05-bonus-core.md](05-bonus-core.md) | (d) bonus jurnalı və funksiyaları | gözləyir |
| 06 | [06-bonus-ui.md](06-bonus-ui.md) | (d) kabinetdə və admin paneldə bonus | gözləyir |
| 07 | [07-partner-panel.md](07-partner-panel.md) | (d) tərəfdaş paneli və hesabat | gözləyir |
| 08 | [08-deploy.md](08-deploy.md) | canlıya çıxarmaq | gözləyir |

Sıra ilə görülür: hər tapşırıq əvvəlkilərə söykənir.

## Nəticələr

- **01:** 17 vahid, 18 baza və 36 brauzer testi keçir; admin paneldə tur, xəbər və info axını sınanıb. Açıq qalan: silinən və ya çıxarılan şəkillərin faylı Storage-də qalır. `db:reset`-dən dərhal sonra ilk sorğular yavaşdır, ona görə brauzer testlərində gözləmə limiti 15 saniyədir.
- **01a:** açıq səhifələr və admin panel yeni dizayna keçib; 17 vahid, 18 baza və 36 brauzer testi keçir. Silmə təsdiqi artıq shadcn dialoqudur. Navbar sabitdir, səhifə keçidləri və yükləmə animasiyaları əlavə olunub (qaydalar `docs/DESIGN.md`-dədir).
- **02:** qeydiyyat, e-poçt təsdiqi, giriş, çıxış, parol bərpası və kabinetdə profil hazırdır (AZ, RU, EN); 24 vahid, 28 baza və 58 brauzer testi keçir. Məktubdakı link `/confirm` səhifəsini açır, təsdiq yalnız düymə basılanda olur. Proxy sessiyanı bütün səhifələrdə yeniləyir; sessiya cookie-lərinin ömrünü itirən köhnə səhv də düzəlib. 03 üçün: daxil olmuş müştərini `src/features/auth/current-account.ts` verir. Açıq qalan: admin giriş forması JavaScript yüklənməmiş göndərilsə, parol ünvan sətrinə düşər.
- **02 (əlavə):** sifarişçinin tələbi ilə bütün fayl adları və səhifə ünvanları ingiliscə oldu (`/tours`, `/login`, `/account`, `/admin/rates`), admin panelin mətnləri koddan `messages/admin.az.json`-a köçdü. Qayda `CLAUDE.md`-yə yazılıb.
- **03:** tur səhifəsindəki forma sifarişi bazaya yazır, WhatsApp düyməsi ayrıca qalır, kabinetdə "Sifarişlərim" var; 35 vahid, 56 baza və 70 brauzer testi keçir. Sifarişçinin rəyi ilə: telefon və ya e-poçtdan biri kifayətdir, uğur bildirişi 3,5 saniyəlik toast-dur, kabinet iki tabdır, eyni sifarişin təkrarı bazada bağlanıb. Sayt serveri indi `SUPABASE_SECRET_KEY` istifadə edir (Vercel-ə də yazılmalıdır). 04 üçün: status dəyişəndə tarixçə trigger ilə özü yazılır; xarici valyutada `exchange_rate`, `subtotal_azn`, `amount_due` boşdur. Açıq qalan: yeni sifariş barədə menecerə bildiriş getmir, sifarişlər admin paneldə 04-dən sonra görünəcək.
- **03 (əlavə):** sifarişçinin tələbi ilə dil səhifə yenilənmədən dəyişir, açıq saytda tam ekran yükləmə çıxarılıb (admin paneldə qalır). Dil dəyişəndə formada yazılıb göndərilməmiş mətn itir.
- **04:** admin paneldə `/admin/orders` (status filtri, sifariş səhifəsi, tarixçə) və `/admin/customers` (axtarış, rolun dəyişdirilməsi) hazırdır; 35 vahid, 82 baza və 74 brauzer testi keçir. Tamamlanmış sifarişi də ləğv etmək olur (PLAN 9.4), heç kim öz rolunu dəyişə bilmir. Telefonda admin menyusu bir sürüşən sətirdir. 05 üçün: `confirm_order`, `complete_order`, `cancel_order` yalnız server açarı ilə çağırılır və icraçını içəridə yoxlayır; bonus məntiqi onları `create or replace` ilə genişləndirsin. `orders` üzərində birbaşa UPDATE server açarı üçün də bağlıdır. Açıq qalan: yeni sifariş barədə menecerə bildiriş getmir; müştəri siyahısında yalnız qeydiyyatlılar var, qeydiyyatsız sifarişçi sifarişin özündə görünür.

## Hər tapşırıqda

1. `main`-i yenilə (`git pull`) və yeni branch aç. 01 istisnadır: onun branch-i artıq var.
2. `docs/PLAN.md` faylını oxu (sxem: 5-ci bölmə, bonus qaydaları: 6-cı və 9-cu bölmələr).
3. Səhifə və ya interfeys varsa, `docs/DESIGN.md`-yə əməl et.
4. Yeni cədvəl = yeni miqrasiya, eyni faylda RLS, GRANT və lazımsa audit trigger-i.
5. Yoxlama: `npm run format`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run db:test`, `npm run test:e2e`.
6. Bu cədvəldə statusu yenilə, nəticəni qısa yaz, commit və push üçün təsdiq istə.

## Lokal mühit

- Docker Desktop açıq olmalıdır. `npm run db:start`, sonra `npm run db:reset` (miqrasiyalar və nümunə məlumat).
- Portlar 563xx-dir (API 56321, baza 56322, Studio 56323). 543xx və 553xx portlarında sifarişçinin başqa layihələri (`mizan-*`) işləyir: **onlara toxunma**.
- `.env` yoxdursa: `.env.example`-ı köçür, dəyərləri `npx supabase status -o env` verir.
- İlk admin: `$env:NEW_USER_PASSWORD='...'; npm run user:create -- ad@example.com admin` (parol ən azı 8 simvol)
- Tipləri yeniləmək: `npm run db:types`.
- Lokal məktublar: http://127.0.0.1:56324 (Mailpit). Linklər `localhost:3000`-ə aparır.
- `supabase/config.jsonc` və ya məktub şablonu dəyişəndə `npm run db:stop`, sonra `npm run db:start`. Kompüter yüklüdürsə, ilk start vaxt limitinə düşə bilər; ikinci cəhd keçir.
- `next start` serverini arxa fonda açsan, portdakı prosesi PID ilə dayandır (`netstat -ano`), tək tapşırığı dayandırmaq kifayət etmir.
- `npm test` xüsusi skriptlə işləyir (`scripts/run-tests.mjs`): Windows-da kiçik `c:` hərfi Vitest-i pozurdu.

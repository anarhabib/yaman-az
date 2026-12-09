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
| 05 | [05-bonus-core.md](05-bonus-core.md) | (d) bonus jurnalı və funksiyaları | hazır (2026-12-09) |
| 06 | [06-bonus-ui.md](06-bonus-ui.md) | (d) kabinetdə və admin paneldə bonus | hazır (2026-12-09) |
| 07 | [07-partner-panel.md](07-partner-panel.md) | (d) tərəfdaş paneli və hesabat | hazır (2026-12-09) |
| 08 | [08-deploy.md](08-deploy.md) | canlıya çıxarmaq | gözləyir |
| 09 | [09-panel-languages.md](09-panel-languages.md) | admin və tərəfdaş panellərində az, ru, en | hazır (2026-12-09) |

Sıra ilə görülür: hər tapşırıq əvvəlkilərə söykənir.

## Nəticələr

- **01:** 17 vahid, 18 baza və 36 brauzer testi keçir; admin paneldə tur, xəbər və info axını sınanıb. Açıq qalan: silinən və ya çıxarılan şəkillərin faylı Storage-də qalır. `db:reset`-dən dərhal sonra ilk sorğular yavaşdır, ona görə brauzer testlərində gözləmə limiti 15 saniyədir.
- **01a:** açıq səhifələr və admin panel yeni dizayna keçib; 17 vahid, 18 baza və 36 brauzer testi keçir. Silmə təsdiqi artıq shadcn dialoqudur. Navbar sabitdir, səhifə keçidləri və yükləmə animasiyaları əlavə olunub (qaydalar `docs/DESIGN.md`-dədir).
- **02:** qeydiyyat, e-poçt təsdiqi, giriş, çıxış, parol bərpası və kabinetdə profil hazırdır (AZ, RU, EN); 24 vahid, 28 baza və 58 brauzer testi keçir. Məktubdakı link `/confirm` səhifəsini açır, təsdiq yalnız düymə basılanda olur. Proxy sessiyanı bütün səhifələrdə yeniləyir; sessiya cookie-lərinin ömrünü itirən köhnə səhv də düzəlib. 03 üçün: daxil olmuş müştərini `src/features/auth/current-account.ts` verir. Açıq qalan: admin giriş forması JavaScript yüklənməmiş göndərilsə, parol ünvan sətrinə düşər.
- **02 (əlavə):** sifarişçinin tələbi ilə bütün fayl adları və səhifə ünvanları ingiliscə oldu (`/tours`, `/login`, `/account`, `/admin/rates`), admin panelin mətnləri koddan `messages/admin.az.json`-a köçdü. Qayda `CLAUDE.md`-yə yazılıb.
- **03:** tur səhifəsindəki forma sifarişi bazaya yazır, WhatsApp düyməsi ayrıca qalır, kabinetdə "Sifarişlərim" var; 35 vahid, 56 baza və 70 brauzer testi keçir. Sifarişçinin rəyi ilə: telefon və ya e-poçtdan biri kifayətdir, uğur bildirişi 3,5 saniyəlik toast-dur, kabinet iki tabdır, eyni sifarişin təkrarı bazada bağlanıb. Sayt serveri indi `SUPABASE_SECRET_KEY` istifadə edir (Vercel-ə də yazılmalıdır). 04 üçün: status dəyişəndə tarixçə trigger ilə özü yazılır; xarici valyutada `exchange_rate`, `subtotal_azn`, `amount_due` boşdur. Açıq qalan: yeni sifariş barədə menecerə bildiriş getmir, sifarişlər admin paneldə 04-dən sonra görünəcək.
- **03 (əlavə):** sifarişçinin tələbi ilə dil səhifə yenilənmədən dəyişir, açıq saytda tam ekran yükləmə çıxarılıb (admin paneldə qalır). Dil dəyişəndə formada yazılıb göndərilməmiş mətn itir.
- **04:** admin paneldə `/admin/orders` (status filtri, sifariş səhifəsi, tarixçə) və `/admin/customers` (axtarış, rolun dəyişdirilməsi) hazırdır; 35 vahid, 82 baza və 74 brauzer testi keçir. Tamamlanmış sifarişi də ləğv etmək olur (PLAN 9.4), heç kim öz rolunu dəyişə bilmir. Telefonda admin menyusu bir sürüşən sətirdir. 05 üçün: `confirm_order`, `complete_order`, `cancel_order` yalnız server açarı ilə çağırılır və icraçını içəridə yoxlayır; bonus məntiqi onları `create or replace` ilə genişləndirsin. `orders` üzərində birbaşa UPDATE server açarı üçün də bağlıdır. Açıq qalan: yeni sifariş barədə menecerə bildiriş getmir; müştəri siyahısında yalnız qeydiyyatlılar var, qeydiyyatsız sifarişçi sifarişin özündə görünür.
- **05:** bonus jurnalı və funksiyaları hazırdır (interfeyssiz); 35 vahid, 162 baza (67-si bonus, 13-ü deaktiv etmə üçün), 76 brauzer, və 2 paralel test keçir. Qazanma (pulla ödənən hissənin faizi, qaydanın hazırkı dəyəri ilə), FIFO, bitmə, ləğv, mənfi balans və icazələr pgTAP ilə yoxlanır. `npm run test:parallel` 8 paralel sorğu ilə eyni balansı xərcləməyə çalışır: yalnız biri keçir; hesab kilidini müvəqqəti çıxaranda test uğursuz olur (yoxlanıb). 06 və 07 üçün:
  - Funksiyalar (hamısı yalnız server açarı ilə): `apply_order_bonus(target, actor, amount)` (menecer, admin və ya sifarişin öz sahibi olan müştəri: server `actor`-a giriş etmiş istifadəçinin id-sini verməlidir; sifariş `new` və ya `confirmed`, müştəri hesabı olmalıdır, bir sifarişə bir dəfə), `adjust_bonus(target_user, actor, amount, reason, request_key)` (yalnız admin; `request_key` formaya bir dəfə yaradılır, təkrar çağırış heç nə dəyişmir), `expire_bonuses()` (gündəlik pg_cron, 00:05 Bakı vaxtı). `complete_order` və `cancel_order` imzaları dəyişməyib, bonusu özləri yazır.
  - Yeni xəta kodları: `YM005` (sorğu icazəli deyil: limit, təkrar, səbəbsiz düzəliş), `YM006` (bonus çatmır), `YM007` (müştəri tapılmadı). Admin panelin xəta mətnləri `db-error.ts`-də var; kabinet üçün mətnləri 06 `messages/`-ə əlavə etsin.
  - Balans: `bonus_balances.balance` vaxtı keçmiş bonusu saymır və mənfi ola bilər; `bonus_lots` hər bonusun qalığını və bitmə tarixini verir. Müştəri yalnız öz sətirlərini görür. Qaydanı admin `bonus_rules`-a yeni sətir əlavə etməklə dəyişir (cədvəl yalnız əlavə qəbul edir, `created_by` özü dolur).
  - Ləğvdə qaytarılan bonus yeni bonus sətri kimi yazılır (köhnə bitmə tarixi, keçibsə +30 gün). Qazanılandan geri alınan hissədən artıq bitmiş pay çıxılır, çünki müştəri onu onsuz da itirib; geri alma sətrində `reason = 'expired_part_not_taken'` yazılır (kabinetdə bunun mətnini 06 `messages/`-də versin). Hamısı bitibsə məbləği 0 olan sətir yazılır.
  - `redemption_id` sütunu var, amma xarici açarı yoxdur: 07 `redemption_requests` cədvəlini yaradanda əlavə etsin.
  - Server açarı saytda 03-də artıq istifadə olunurdu, bu tapşırıqda yeni deyil. Server açarı bonus cədvəllərinə yalnız oxuya bilir, yazı yalnız funksiyalarla olur.
  - Silinə bilməyən müştəri (bonusu və ya sifarişi var) deaktiv edilir: `set_customer_active(target, actor, active)` (yalnız admin) girişi bağlayır (`auth.users.banned_until`), sessiyaları silir; `list_customers(search, only_active)` süzgəc verir. Admin paneldə düymə, "Deaktiv" nişanı və "Yalnız aktivlər" süzgəci var (04-ün səhifəsinə əlavə). Köhnə access token ən çox 1 saat işləyə bilər. 06 üçün: bonus qazanan test istifadəçisini `deleteTestUser` ilə silmək xəta verər; testdə bonusu olmayan istifadəçi götür.
  - Açıq qalan: qeydiyyatsız sifariş tamamlandıqdan sonra hesaba bağlanarsa, bonus qazanılmır. `pg` paketi quraşdırılmadı (icazə verilmədi), ona görə paralel test HTTP üzərindən 8 sorğu göndərir. Paralel testin istifadəçiləri `db:reset`-ə qədər qalır (jurnal silinmir).
- **06:** kabinetdə "Bonus" tabı (balans, ən yaxın bitmə, etibarlılıq müddəti, tarixçə, şəxsi QR və "Yeni kod al"), "Sifarişlərim"-də bonusla ödəmə, admin paneldə `/admin/bonus` (qaydalar) və `/admin/customers/[id]` (balans, tarixçə, əl ilə düzəliş) hazırdır; 46 vahid, 173 baza, 2 paralel və 98 brauzer testi keçir. Menecer və admin sifariş səhifəsində müştərinin bonusunu onun sifarişinə tətbiq edə bilir ("Müştərinin bonusunu tətbiq et", `apply_order_bonus` icazəni özü yoxlayır). QR yalnız təsadüfi tokeni (48 hex simvol) daşıyır, ad, e-poçt və hesab nömrəsi yoxdur; `customer_qr` cədvəlini yalnız server açarı oxuyur. QR şəkli `uqr` paketi ilə serverdə çəkilir (yeni asılılıq). 07 üçün:
  - Tərəfdaş QR-ı oxuyanda tokeni `customer_qr.token` ilə server açarı ilə axtarsın. Funksiyalar: `get_customer_qr(actor)`, `renew_customer_qr(actor)` (yalnız server açarı); yenilənəndə köhnə token dərhal itir.
  - Kabinetdə `redemption_requests` üçün yer hələ yoxdur: sorğu və "Kodu göstər" 07-də Bonus tabına əlavə olunsun.
  - Müştəri bonusu yalnız AZN qiymətli və ya təsdiqlənmiş sifarişə tətbiq edir (USD/EUR sifarişdə "təsdiqdən sonra" yazılır). Bonus bir sifarişə bir dəfə tətbiq olunur, tətbiqdən sonra kabinetdə geri almaq yoxdur.
  - Adjust səbəbi müştərinin tarixçəsində olduğu kimi görünür (admin formasında yazılıb).
  - Açıq qalan: kabinetdə tarixçə son 50 əməliyyatla məhduddur. Test istifadəçisinə bonus verən brauzer testləri (`bonus-cabinet`, `bonus-admin`) müştərini, sifarişi və qaydanı `db:reset`-ə qədər saxlayır (jurnal silinmir); tur gizlədilir. Bonus qaydası testləri o vaxta qədər bir neçə eyni qayda sətri əlavə edir; pgTAP indi "hazırkı qayda"nı yoxlayır.
- **07:** `/partner` paneli (AZ), kabinetdə sorğu və "Kodu göstər", admin paneldə `/admin/partners` hazırdır; 58 vahid, 257 baza (84-ü tərəfdaş üçün), 5 paralel və 124 brauzer testi (26-sı tərəfdaş üçün) keçir. Axın: tərəfdaş QR-ı oxuyur və ya mətnini yazır → ad ("Anar H.") və xərcləyə biləcəyi bonus görünür → məbləğ → 5 dəqiqəlik sorğu (heç nə xərclənmir) → müştəri kabinetdə (4 saniyədən bir yenilənir) "Kodu göstər" basır → 6 rəqəmli kod bir dəfə göstərilir, bazada yalnız duzlu hash saxlanır → tərəfdaş kodu yazır → bonus silinir. Qərarlar:
  - Cədvəllər `partners`, `partner_members` (bir işçi bir tərəfdaşa aiddir), `redemption_requests`; `bonus_ledger.redemption_id` üçün xarici açar əlavə olundu. Cədvəlləri brauzerdən oxumaq olmur: tərəfdaş və müştəri yalnız `actor` yoxlayan funksiyalarla işləyir (`partner_lookup`, `create_redemption`, `show_redemption_code`, `confirm_redemption`, `cancel_redemption`, `partner_requests`, `pending_redemptions`, `partner_report`). Tərəfdaş müştərinin hesab nömrəsini heç vaxt görmür.
  - `confirm_redemption` səhv kodda xəta atmır, nəticəni qaytarır (`wrong_code`, `locked`, `expired`, `closed`, `not_shown`, `not_enough`), çünki xəta cəhd sayını geri qaytarardı. Kilid sırası: sorğu sətri, sonra bonus hesabı. 8 paralel təsdiq bir dəfə xərcləyir; 8 paralel səhv kod cəhdi tam 5 cəhd sayır (kilid çıxarılanda testlər uğursuz olur, yoxlanıb).
  - Panelə giriş: rol `partner` və aktiv tərəfdaşda üzvlük birlikdə lazımdır. Admin işçini e-poçtla əlavə edir (hesab əvvəlcə qeydiyyatdan keçməlidir), rol `partner` olur, çıxarılanda yenə `customer`. Menecer və admin işçi ola bilmir.
  - Ödəniş faizi sorğu yaranan anda sorğuda saxlanır. Hesabat təsdiqlənmiş sorğulardan, Bakı vaxtı ilə aylıq; CSV: UTF-8 BOM, nöqtəli vergül, onluq vergül, `=+-@` ilə başlayan ad neytrallaşdırılır. Admin hesabatı hər tərəfdaş üçün tərəfdaş səhifəsindədir.
  - Bonus limiti (`max_spend_percent`) tərəfdaşda tətbiq olunmur: plan onu yalnız sifariş üçün verir.
  - Müştəri kabinetinin "Tarixçə"sində tərəfdaşda xərcləmə ayrıca mətnlə (`spendAtPartner`) görünür, səbəb sahəsində tərəfdaşın adı var.
  - Rəqəmlər brauzerdə və Node-da fərqli yazılır (`100.00` və `100,00`), ona görə tərəfdaşın və kabinetin client komponentlərinə məbləğ hazır mətn kimi serverdən gəlir.
  - QR kamera ilə oxunur: `qr-scanner` kitabxanası brauzerin öz oxuyucusunu (Chrome, Edge), o olmayanda (iPhone Safari, Firefox) öz dekoderini işlədir; kamera icazəsiz qalanda kodun mətni əllə yazılır. Kamera ilə oxutma real telefonda yoxlanmayıb. Məbləğ sahəsi mətn klaviaturası ilə açılır və `120.50` kimi nöqtəni də, vergülü də qəbul edir. Açıq qalan: Sorğu və kod müştəriyə bildirişlə çatmır, kabinet açıq olmalıdır. Tərəfdaşın və işçinin testlərdə yaranan sətirləri (sorğu, bonus) `db:reset`-ə qədər qalır; tərəfdaş söndürülür. Bütün tərəfdaşların aylıq yekun cədvəli (ödənişi bir yerdə görmək üçün) yoxdur, hesabat hər tərəfdaşın səhifəsindədir.

## Hər tapşırıqda

1. `main`-i yenilə (`git pull`) və yeni branch aç. 01 istisnadır: onun branch-i artıq var.
2. `docs/PLAN.md` faylını oxu (sxem: 5-ci bölmə, bonus qaydaları: 6-cı və 9-cu bölmələr).
3. Səhifə və ya interfeys varsa, `docs/DESIGN.md`-yə əməl et.
4. Yeni cədvəl = yeni miqrasiya, eyni faylda RLS, GRANT və lazımsa audit trigger-i.
5. Yoxlama: `npm run format`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run db:test`, `npm run test:parallel`, `npm run test:e2e`.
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

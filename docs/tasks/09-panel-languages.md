# 09. Admin və tərəfdaş panellərində dil

Sifarişçinin tələbi: panellərdə `az`, `ru`, `en` olsun, seçim göz qabağında olmasın; panelə yazılan məzmun (tur adı, xəbər və s.) tərcümə olunmur, yalnız interfeys dili dəyişir. İstifadəçilər üçün saytın əsas dili `az` qalır.

## Qərarlar
- Panellər `[locale]` marşrutlaşmasından kənardadır, ona görə dil `panel-locale` cookie-sindədir (`src/i18n/panel-locale.ts`). Cookie yoxdursa `az`.
- `src/i18n/request.ts` sayt sorğusuna `messages/{dil}.json`, panel sorğusuna `{ admin, partner }` mətnlərini verir.
- Mətnlər: `messages/admin.{az,ru,en}.json`, `messages/partner.{az,ru,en}.json`. `tests/messages.test.ts` açarların və `{dəyişənlərin}` eyniliyini yoxlayır.
- Oxumaq: komponentdə `useAdminText()` / `usePartnerText()`, server kodunda `await getAdminText()` / `getPartnerText()`. Tarix və məbləğ üçün `usePanelLocale()` / `getPanelLocale()`.
- Form yoxlayıcıları (`parse-*.ts`) mətni parametr kimi alır, `describeDbError` mətni özü oxuyur.
- Dil düymələri (`PanelLocaleSwitcher`): admin və tərəfdaş navbarında, giriş səhifələrində. Kiçik AZ / RU / EN yazıları, cari dil altından xətlidir.

## Yoxlama
`npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e` (`panel-language.spec.ts` yeni).

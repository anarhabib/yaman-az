# Dizayn bələdçisi

Hər yeni səhifə və komponent bu qaydalarla yazılır. Dizayn 01a tapşırığında qəbul edilib: böyük mənzərə, yumru çərçivələr, şüşə panellər, lime düymələr, ölçülü hərəkət.

## Yeni açıq səhifə

Səhifə şəkilli (və ya tünd) çərçivə ilə başlayır, çünki sabit navbar onun üstündə durur:

```tsx
import { useTranslations } from 'next-intl';

import { PageHero } from '@/components/common/page-hero';
import { Card, CardContent } from '@/components/ui/card';

export default function PartnersPage() {
  const translate = useTranslations('partners');

  return (
    <>
      <PageHero title={translate('title')} image="/photos/baku.jpg" />
      <div className="wrap mt-6">
        <Card>
          <CardContent>{/* səhifənin məzmunu */}</CardContent>
        </Card>
      </div>
    </>
  );
}
```

Faylın yeri:

| Səhifə | Qovluq | Nə alır |
|---|---|---|
| `notFound()` çağırmayan (siyahı, forma, kabinet) | `src/app/[locale]/(sections)/` | keçid |
| `notFound()` çağıran (tək tur, tək xəbər) | `src/app/[locale]/` | keçid |

Açıq saytda tam ekran yükləmə yoxdur, `loading.tsx` əlavə etmə: yeni səhifə hazır olana qədər köhnəsi ekranda qalır. Gözləmə yalnız həqiqi olanda, kliklənən yerin yanında göstərilir (`NavPending`, `CardPending`, `LocalePending`). Dil keçidi də səhifəni yeniləmir.

Mətnlər üç dildə yazılır: `messages/az.json`, `ru.json`, `en.json`. Qovluq adı ingiliscə olur, çünki o, həm də səhifənin ünvanıdır.

## Rəng və forma

- Rənglər və radius yalnız `src/app/globals.css` dəyişənlərindədir. Komponentdə hex yazılmır.
- Əsas hərəkət düyməsi lime (`--primary`), mətn və tünd panellər tünd şam yaşılı (`bg-ink`), fon adaçayı.
- Şəkil üstündə panel üçün `glass` utility-si.
- Məzmun eni `wrap` utility-si ilə verilir.
- Saytda uydurma reytinq, rəy və rəqəm göstərilmir.

## Komponentlər

Əvvəl hazır olana bax; böyük, CSS ilə dolu öz komponentini yazma.

| Lazım olan | İşlət |
|---|---|
| Düymə, kart, forma sahəsi, cədvəl, dialoq, akkordeon | `src/components/ui/` (shadcn; çatışmayanı `npx shadcn add ...`) |
| Etiketli forma sahəsi | `Labelled` + `Input` / `NativeSelect` / `Textarea` |
| Səhifə başlığı | `PageHero` |
| Bölmə başlığı və "hamısı" linki | `SectionHeading` |
| Oxlu əsas düymə-link | `ArrowLink` |
| Yükləmə animasiyası | `TravelLoader` (`src/components/motion/`) |
| Uğur bildirişi | `toast.success` (`sonner`), özü itir. Xəta və oxunmalı göstəriş formanın yanında qalır |
| Eyni səhifədə bölmələr | `Tabs` |

Admin səhifəsi `src/app/admin/(panel)/` altında yazılır: navbar və yükləmə animasiyası hazır gəlir, forma üçün `EditForm` var. Admin mətnləri `messages/admin.az.json`, `admin.ru.json`, `admin.en.json` fayllarına yazılır (açarlar eyni olmalıdır, test yoxlayır). Komponentdə `useAdminText()`, server kodunda `await getAdminText()` ilə oxunur. Tarix və məbləğ `usePanelLocale()` dilində göstərilir. Tərəfdaş paneli üçün eyni qayda: `partner.*.json`, `usePartnerText()`, `getPartnerText()`.

## Hərəkət

- Token və keyframe-lər `src/app/motion.css`-dədir. Həmişə `motion-safe:` və ya `motion-reduce:` ilə.
- Menyu linki `prefetch` ilə, kart linki `IntentLink` + `CardPending` ilə yazılır.
- Eyni səhifədə siyahı dəyişəndə dəyişikliyi `startTransition` içində et və elementləri `ViewTransition`-a bürü.
- Axtarış forması `next/form` ilə yazılır, göndərmə düyməsi gözləmə halını göstərir.
- Radix `Content` elementinin özünə CSS keçidi qoyma (Radix onu söndürür); keçid daxili elementdə olur.

## Sabit navbar

- Yapışqan (`sticky`) element `top-(--header-clearance)` işlədir ki, navbar-ın arxasında qalmasın.
- Səhifə daxili lövbərlər üçün əlavə iş lazım deyil, boşluq `html`-də verilib.

## Təhvildən əvvəl

- Telefon (390 px) və kompüter eni; yana sürüşmə olmamalıdır.
- Klaviatura ilə fokus görünür, toxunma hədəfi ən azı 44 px.
- Sürüşdürəndə heç nə navbar-ın arxasında ilişib qalmır.

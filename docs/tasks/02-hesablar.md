# 02. Müştəri hesabı

## Ediləcək
- `/[locale]/qeydiyyat`, `/giris`, çıxış, parol bərpası (email). Telefon OTP sonraya qalır.
- Kabinet `/[locale]/kabinet`: profil (ad, telefon, dil).
- `src/proxy.ts`: açıq səhifələrdə də Supabase sessiyasını yenilə (indi yalnız `/admin`). next-intl cavabının cookie-ləri itməsin.
- Email təsdiqi açıq olsun (`supabase/config.jsonc`); lokalda məktublar Mailpit-də görünür.
- Mətnlər AZ, RU, EN.

## Qəbul şərti
- Müştəri yalnız öz profilini görür və dəyişir; rolunu dəyişə bilmir.
- Testlər: qeydiyyat → təsdiq → giriş → profil; başqasının profilinə giriş rədd edilir.

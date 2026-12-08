# 07. Tərəfdaş paneli

## Ediləcək
- Cədvəllər: `partners`, `partner_members`, `redemption_requests`.
- `/partner`: QR oxutma → məbləğ → 5 dəqiqəlik sorğu → müştəri kabinetdə "Kodu göstər" → tərəfdaş kodu daxil edir → bonus silinir.
- Kod bazada yalnız hash; ən çox 5 cəhd (cəhd sayı xəta olanda da saxlanmalıdır).
- Aylıq hesabat və CSV; hər tərəfdaşın ödəniş faizi (başlanğıc 100%).
- Admin: tərəfdaşlar və işçiləri.

## Qəbul şərti
- QR tək başına heç nə xərcləmir; tərəfdaş yalnız öz əməliyyatlarını görür.
- Eyni sorğunun iki dəfə (və paralel) təsdiqi bir dəfə bonus silir (test).

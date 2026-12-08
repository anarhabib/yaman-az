# 04. Admin: sifarişlər və müştərilər

## Ediləcək
- Sifariş siyahısı və səhifəsi, status keçidləri: new → confirmed → completed; ləğv son haldır.
- Status yalnız baza funksiyaları ilə dəyişsin (birbaşa UPDATE yoxdur), tarixçə yazılsın.
- Xarici valyutada menecer təsdiq zamanı AZN məzənnəsini yazır (`subtotal_azn`).
- Müştəri siyahısı; rolları yalnız admin dəyişir.
- Bütün əməliyyatlar audit jurnalında.

## Qəbul şərti
- Yanlış status keçidi rədd edilir; menecer rol dəyişə bilmir (testlərlə).

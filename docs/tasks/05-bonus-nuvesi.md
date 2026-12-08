# 05. Bonus nüvəsi (interfeyssiz)

Ən həssas tapşırıqdır. `docs/PLAN.md` 6-cı bölmə və 9-cu bölmədəki qəbul edilmiş cavablar məcburidir.

## Ediləcək
- Cədvəllər: `bonus_rules`, `bonus_accounts`, `bonus_ledger`, `bonus_lot_consumptions`; görünüşlər `bonus_lots`, `bonus_balances` (`security_invoker`).
- Ledger və consumptions: UPDATE/DELETE/TRUNCATE trigger ilə bloklanır. Balans sahəsi yoxdur.
- Funksiyalar (bir tranzaksiya, yalnız server açarı ilə çağırılır, icraçının rolu içəridə yoxlanır): sifarişi tamamla (+3%), sifarişə bonus tətbiq et, ləğv et, əl ilə düzəliş (səbəblə), vaxtı keçənləri yandır (gündəlik pg_cron).
- Server açarı bu mərhələdə ilk dəfə saytda istifadə olunacaq: yalnız server modulunda, `NEXT_PUBLIC_` olmadan.

## Qaydalar
- 3% yalnız pulla ödənən hissədən; faiz admin ayarıdır, keçmiş yazılar dəyişmir.
- 12 ay; ən tez bitən bonus birinci xərclənir.
- Ləğvdə xərclənən bonus qayıdır (vaxtı keçibsə +30 gün); qazanılan geri alınır, balans mənfi ola bilər.

## Qəbul şərti (mütləq testlər)
- pgTAP: qazanma, FIFO, bitmə, ləğv, mənfi balans, təkrar çağırış, icazələr.
- Node testi: iki paralel bağlantı eyni balansı xərcləməyə çalışır, yalnız biri uğurlu olur.

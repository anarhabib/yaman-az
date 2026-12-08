# 03. Sifarişlər

## Ediləcək
- Cədvəllər: `orders`, `order_status_history`, `payments` (boş, gələcək ödəniş üçün). Sahələr: `docs/PLAN.md`, 5-ci bölmə.
- Tur səhifəsindəki forma sifarişi bazaya yazsın; WhatsApp düyməsi qalsın.
- Qeydiyyatsız sifariş olar. Təsdiqlənmiş email ilə sonradan hesaba bağlanır.
- Qiymət serverdə `departure_id` üzrə hesablanır, brauzerdən gələn qiymətə inanılmır.
- Spam və təkrar qoruması: gizli sahə (honeypot), sürət limiti, `idempotency_key`.
- Kabinetdə "Sifarişlərim".

## Diqqət
- `save_tour` tarixləri id ilə saxlayır; sifarişi olan tarix silinməməlidir (FK `restrict`) və admin üçün aydın xəta çıxmalıdır.

## Qəbul şərti
- Anonim istifadəçi sifarişləri oxuya bilmir; müştəri yalnız özününkünü görür.
- Eyni sorğu iki dəfə gəlsə, bir sifariş yaranır.

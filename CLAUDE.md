@AGENTS.md

# Yaman Shop & Travel

- Sifarişçi ilə Azərbaycan dilində danış.
- Plan və qəbul edilmiş qərarlar: `docs/PLAN.md`. Tapşırıqlar: `docs/tasks/README.md`.
- Bir sessiyada yalnız bir tapşırıq. Sonda tapşırıq cədvəlində statusu yenilə.
- Commit, push və PR-dan əvvəl təsdiq istə. PR-ı sifarişçi özü açır.
- Kod yazanda `readable-code-style` skillindən istifadə et.
- Bütün fayl və qovluq adları (səhifə ünvanları da) ingiliscədir.
- Kodda yalnız ingilis dili: ad, şərh və test. İstifadəçiyə görünən mətnlər `messages/` fayllarındadır (admin panel: `messages/admin.*.json`, tərəfdaş paneli: `messages/partner.*.json`). İstisna: məktub şablonları (`supabase/templates/`), nümunə məlumat (`supabase/seed-data/`), foto müəlliflərinin adları, slug hərfləri cədvəli və onun testi.
- Yeni səhifə və ya interfeys yazmazdan əvvəl `docs/DESIGN.md` oxu və ona əməl et.
- Gizli açarlar yalnız `.env` faylında. Repo açıqdır (public).

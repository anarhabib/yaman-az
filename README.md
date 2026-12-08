# Yaman Shop & Travel

Bakı turizm agentliyinin yeni veb saytı. Plan: [docs/PLAN.md](docs/PLAN.md).

## Lokal quraşdırma

Lazımdır: Node.js 24, Docker Desktop (açıq olmalıdır).

1. Asılılıqları qur və bazanı işə sal:

   ```bash
   npm install
   npm run db:start
   ```

2. `.env.example` faylını `.env` adı ilə köçür. Açarları `npx supabase status -o env` göstərir.

3. Cədvəlləri və nümunə məlumatı yüklə, saytı aç:

   ```bash
   npm run db:reset
   npm run dev
   ```

`npm run db:reset` lokal bazanı tam silib yenidən qurur.

Portlar: API 56321, baza 56322, Studio 56323.

## Admin panel

Panel `/admin` ünvanındadır. İlk admin hesabı (PowerShell):

```powershell
$env:NEW_USER_PASSWORD='güclü parol'; npm run user:create -- ad@example.com admin
```

Rollar: `customer`, `partner`, `manager`, `admin`. Panelə yalnız `manager` və `admin` girir; əməliyyat jurnalını yalnız `admin` görür.

## Yoxlama

| Əmr | Nə yoxlayır |
|---|---|
| `npm run lint` | kod qaydaları |
| `npm run typecheck` | TypeScript tipləri |
| `npm test` | tur görünürlüyü, filtrlər, admin formaları, tərcümələr |
| `npm run db:test` | bazanın təhlükəsizlik qaydaları (RLS) |
| `npm run test:e2e` | brauzer testləri: sayt və admin panel (Microsoft Edge lazımdır) |

Baza və brauzer testləri işləyən lokal baza tələb edir. Brauzer testləri `npm run db:reset`-dən sonrakı nümunə məlumata söykənir.

Turlar, xəbərlər və info səhifələri bazadan oxunur. Nümunə məlumat `supabase/seed-data` qovluğundadır.

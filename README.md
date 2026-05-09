# Tattoo Brand · Webshop

Premium semi-permanent tattoo D2C webshop.

```
tattoo-brand/
├── storefront/                  # Next.js 16 + Tailwind v4 + shadcn/ui
├── backend/                     # Medusa.js v2 (Turborepo monorepo)
│   └── apps/
│       └── backend/             # Medusa app
└── docker-compose.yml           # Local Postgres + Redis
```

## Prerequisites

- Node.js 20+
- Docker (for local Postgres + Redis)

## First-time setup

### 1. Boot Postgres + Redis

From repo root:

```bash
docker compose up -d
```

Spins up:
- Postgres on `localhost:5432` (`medusa` / `medusa` / db `medusa-db`)
- Redis on `localhost:6379`

### 2. Install backend deps

```bash
cd backend
npm install
```

### 3. Run migrations + create admin

The Medusa app already has an `.env` pointing to the local Postgres (see `backend/apps/backend/.env`).

```bash
cd backend/apps/backend
npx medusa db:migrate
npx medusa user --email admin@example.com --password supersecret
```

### 4. (Optional) Seed demo data

```bash
cd backend
npm run backend:seed
```

### 5. Start backend

```bash
cd backend
npm run backend:dev
```

- Admin: http://localhost:9000/app
- Store API: http://localhost:9000/store

### 6. Create a publishable API key

Open http://localhost:9000/app, log in with the admin user from step 3, then go to **Settings → Publishable API Keys → Create**. Copy the key.

### 7. Configure storefront

```bash
cd storefront
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=<paste the key from step 6>
NEXT_PUBLIC_MEDUSA_REGION_ID=<optional: paste region ID if you have multiple>
```

> If `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` is empty, the storefront falls back to mock data from `lib/products.ts`. Useful for frontend-only development without running the backend.

### 8. Start storefront

In a second terminal:

```bash
cd storefront
npm run dev
```

- Storefront: http://localhost:3000

## Daily development

```bash
# Terminal 1 — DB + Redis
docker compose up -d

# Terminal 2 — Medusa backend + admin
cd backend && npm run backend:dev

# Terminal 3 — Next.js storefront
cd storefront && npm run dev
```

## Storefront routes (skeleton)

All routes from the brief are scaffolded in `storefront/app/`:

- **Marketing**: `/`, `/about`, `/how-it-works`, `/artists`, `/custom`, `/reviews`, `/care-instructions`, `/faq`, `/contact`
- **Shop**: `/shop`, `/shop/{singles,sleeves,packs,new,sale}`, `/products/[slug]`, `/collections/[slug]`
- **Cart & checkout**: `/cart`, `/checkout`, `/checkout/success`
- **Account**: `/login`, `/register`, `/account`, `/account/{orders,addresses,wishlist,settings}`
- **Legal**: `/privacy`, `/terms`, `/cookies`, `/returns`, `/shipping`, `/legal/responsible-person`

Storefront currently uses mock data from `storefront/lib/products.ts`. Wire it to Medusa's `/store/products` endpoint once the backend is up — replace `getProducts*` helpers with `fetch` calls to `${NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/products`.

## Stack

- **Storefront**: Next.js 16, React 19, Tailwind v4, shadcn/ui (base-ui), TypeScript
- **Backend**: Medusa.js v2, PostgreSQL 16, Redis 7
- **Payments**: Stripe (configure in `backend/apps/backend/.env`)
- **Email**: Resend (configure in `backend/apps/backend/.env`)

## Production deploy targets

- Storefront → Vercel
- Backend → Hetzner CX22+ via Docker
- DB → Hetzner managed Postgres or Supabase
- Storage → Cloudflare R2

## Open decisions (from project brief)

- Brand naming (currently using `INKLINE` as placeholder in `storefront/lib/site-config.ts`)
- Legal entity (Estonia OÜ vs SRB vs hybrid)
- EU Responsible Person
- Final OEM partner
- Sanity CMS — yes/no
- i18n — RS only or RS + EN + DE

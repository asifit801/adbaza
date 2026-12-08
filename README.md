# Adbaza

Free local classifieds for **Rawalpindi** — property, phones, furniture, bikes, and jobs.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Prisma + **Neon Postgres** (`DATABASE_URL` pooled, `DATABASE_URL_UNPOOLED` for migrations)
- Cookie JWT auth (`jose` + `bcryptjs`)
- Local image uploads under `public/uploads/`

## Quick start

```bash
npm install
# Link Neon (once) and pull connection strings into .env.local — never commit that file
npm i -g neon@latest   # or: npm i -g neon@latest --prefix ~/.local
neon login             # or set NEON_API_KEY in the environment (do not paste keys into chat)
neon init -y --org-id <org-id> --project-id <project-id> --branch production --services postgres
neon deploy            # applies neon.ts and writes DATABASE_URL* into .env.local
# Ensure AUTH_SECRET is set in .env.local (see .env.example)
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Product scope for this phase stays **Rawalpindi-only**.

### Demo accounts

After seeding:

| Email | Password |
| --- | --- |
| `ali@adbaza.demo` | `password123` |
| `sana@adbaza.demo` | `password123` |
| `hassan@adbaza.demo` | `password123` |
| `ayesha@adbaza.demo` | `password123` |

Seed creates **26** Rawalpindi listings across all five categories.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production (`build` runs `prisma migrate deploy`) |
| `npm run db:migrate` | Apply migrations (`prisma migrate deploy`) |
| `npm run db:seed` | Reset & seed demo data |
| `npx prisma studio` | Browse DB |

## MVP features

- Home: brand hero, search, categories, recent ads
- Search / filter by keyword + category
- Post ad (PKR, area, phone/WhatsApp, photos) — login required
- Listing detail + call / WhatsApp contact
- My ads: edit, delete, mark sold / relist
- Report listing
- Register / login

## Environment

Copy names from `.env.example`. Typical local file after Neon pull is `.env.local` (gitignored):

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Neon Postgres URL (app / Prisma Client) |
| `DATABASE_URL_UNPOOLED` | Direct Neon URL (Prisma Migrate) |
| `AUTH_SECRET` | Long random string for JWT cookie signing |

Never commit real connection strings or secrets.

## Deploy on Vercel

1. Import the GitHub repo and deploy as usual.
2. In the Vercel project **Settings → Environment Variables**, set these **names** (paste values from the Neon Console / your local `.env.local`; do not put values in git or chat):
   - `DATABASE_URL`
   - `DATABASE_URL_UNPOOLED`
   - `AUTH_SECRET`
3. Apply them to Production (and Preview if you want preview deploys to hit a Neon branch).
4. Redeploy. The `npm run build` script runs `prisma migrate deploy` before `next build`, so schema is applied on each production build when the DB env vars are present.
5. Optional one-time demo data against production Neon (run locally with production URLs loaded, or from a secure CI job): `npm run db:seed`. Prefer a Neon **non-production** branch for seed experiments.

Safe-to-commit Neon project config: `neon.ts` (declares services / branch policy). Local link metadata `.neon` is gitignored.

## Notes

- Image uploads write to `public/uploads/listings/` (gitignored except seed art).
- Domain target: **adbaza.com** (register after MVP is live).

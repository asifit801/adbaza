# Adbaza

Free local classifieds for **Rawalpindi** — property, phones, furniture, bikes, and jobs.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Prisma + SQLite (swap `DATABASE_URL` / provider to Postgres when ready)
- Cookie JWT auth (`jose` + `bcryptjs`)
- Local image uploads under `public/uploads/`

## Quick start

```bash
npm install
cp .env.example .env   # if needed
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
| `npm run build` / `npm start` | Production |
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

```
DATABASE_URL="file:./dev.db"
AUTH_SECRET="change-me-to-a-long-random-string"
```

For Postgres later, change the Prisma `provider` to `postgresql` and set a Postgres `DATABASE_URL`, then migrate.

## Notes

- Image uploads write to `public/uploads/listings/` (gitignored except seed art).
- Domain target: **adbaza.com** (register after MVP is live).

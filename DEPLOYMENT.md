# Free hosting setup

| Part | Host | Free tier notes |
|---|---|---|
| Database | Neon Postgres (Free plan) | 0.5 GB, scales to zero when idle and wakes on the next query; no card, no expiry |
| API + product images | Vercel (Hobby) | `api/index.js` serverless function; `/public` images served from Vercel's CDN |

## 1. Database — Neon
1. Sign up at https://neon.tech (GitHub login works) and create a project (any region close to you, e.g. Frankfurt).
2. Copy the **connection string** from the dashboard (it looks like `postgresql://USER:PASSWORD@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require`).
3. Create tables and load the product data once, from this repo on your machine:
   ```bash
   npm install
   DB_URL="<connection string>" npm run db:setup
   ```

## 2. API — Vercel
1. https://vercel.com → **Add New → Project** → import this repo. Framework preset: *Other*. Root directory: `./`. No build command.
2. Environment variable: `DB_URL` = the Neon connection string.
3. Deploy, then check `https://<project>.vercel.app/health` → `{"status":"ok"}`, `/products/count`, and an image such as `/img/phones/apple-iphone-11/black/00.webp`.
4. Put that URL into the frontend's `REACT_APP_API_URL` (see the frontend repo).

## Local development
```bash
cp .env.example .env   # set DB_URL (DB_SSL=false for a local Postgres)
npm install && npm run db:setup && npm run dev
```

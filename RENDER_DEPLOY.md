# Render Deployment Guide (Frontend + Backend)

## 1) What is implemented

- Frontend reads and updates data through backend APIs.
- Admin login now validates against backend credentials/JWT.
- Public pages (home, about, contact, whatsapp, inquiries) are backend-driven with local fallback.
- Full backend CRUD is available for diamonds, jewelry, inquiries, and site content.

## 2) Create database (free)

Recommended: MongoDB Atlas free tier.

- Create cluster and database.
- Copy connection string.

## 3) Deploy backend on Render (Web Service)

Service settings:
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`

Environment variables:
- `PORT=8080`
- `MONGODB_URI=<your mongodb atlas uri>`
- `JWT_SECRET=<long random secret>`
- `ADMIN_USERNAME=<admin username>`
- `ADMIN_PASSWORD=<strong password>`
- `FRONTEND_ORIGIN=<your frontend render url>`

Health check:
- `GET /api/health`

## 4) Deploy frontend on Render (Static Site)

Service settings:
- Root Directory: project root
- Build Command: `npm install ; npm run build`
- Publish Directory: `dist`

Environment variables:
- `VITE_API_BASE_URL=<your backend render url>/api`

Static site rewrite rule (Render dashboard):
- Source: `/*`
- Destination: `/index.html`
- Action: `Rewrite`

## 5) Local development

In separate terminals:
- Backend: `npm --prefix server install` then `npm --prefix server run dev`
- Frontend: `npm install` then `npm run dev`

Create env files from examples:
- `.env` from `.env.example`
- `server/.env` from `server/.env.example`

## 6) Media storage and CDN recommendation

Best free/easy option:
- Cloudinary free tier for images + videos.

Why:
- CDN included globally.
- Automatic optimization (format, quality, resize).
- Good Render compatibility.

Alternative:
- ImageKit (free) also strong for image CDN.

Avoid in production:
- Local `uploads/` only (ephemeral on Render unless persistent disk is paid and still region-bound).

## 7) About Render server sleeping

- Render free web services can spin down after inactivity.
- "Always on" requires a paid Render instance.
- If you need no-sleep backend, move backend to paid Render or a platform with always-on free tier constraints that fit your usage.

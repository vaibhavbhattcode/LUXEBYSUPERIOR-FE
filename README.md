# Luxe By Superior - Frontend

React + TypeScript + Vite frontend application for the Luxe By Superior jewelry/diamonds website.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

The app will run on `http://localhost:5173`

## Environment Variables

Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

For Vercel deployment, set this to your backend URL.

## Build

```bash
npm run build
```

Output will be in the `dist/` folder.

## Deployment

### Vercel
1. Push this folder to a GitHub repo as the root
2. Create a new Vercel project pointing to this repo
3. Set environment variable: `VITE_API_BASE_URL=<your-render-backend-url>/api`
4. Deploy

## Features

- Admin panel for managing diamonds, jewelry, and site content
- Public pages: Home, About, Contact, Product listings
- Real-time updates from backend
- JWT authentication for admin
- Responsive design with Tailwind CSS

## Tech Stack

- React 18.3.1
- TypeScript
- Vite 5.4.21
- Tailwind CSS 4.1.4
- TanStack React Query 5
- Wouter (client-side routing)

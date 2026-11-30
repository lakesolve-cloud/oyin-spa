# Oyin Massage & Spa

Website for Oyin Massage & Spa — private luxury wellness in Lagos.

Live site: https://oyin-spa.vercel.app/

## Tech stack

- [Vite](https://vitejs.dev/) + React + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/) components
- [Supabase](https://supabase.com/) for therapists and the admin dashboard
- Hosted on [Vercel](https://vercel.com/) — every push to `main` deploys to production

## Running locally

Requires Node.js 18+.

```sh
npm install
npm run dev
```

Create a `.env` file with the Supabase settings (the same values set in Vercel):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

## Useful scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start the local dev server      |
| `npm run build`   | Build for production (`dist/`)  |
| `npm run preview` | Serve the production build      |
| `npm run lint`    | Check code with ESLint          |
| `npm test`        | Run tests                       |

## Where things live

- `src/pages/` — one file per page (Home, Services, Packages, Booking, …)
- `src/data/services.ts` — all services, prices and packages
- `src/lib/festive.ts` — festive season dates and on/off switch
- `src/components/` — navbar, footer, layout and shared UI
- `supabase/` — database migrations

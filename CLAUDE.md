# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured in this project.

## Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=<supabase-project-url>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<supabase-anon-key>
```

## Architecture

**RestoScan** is a restaurant ordering system built with Next.js 15 App Router, Supabase, and Zustand.

### Route Structure

- `/` — Public landing page
- `/login` — Admin login (email/password via Supabase Auth)
- `/menu/[table]` — Customer-facing menu (no auth); table number drives the order flow
- `/reserve` — Reservation page
- `/admin` — Protected admin dashboard (requires active session)
- `/admin/crud` — Menu item management
- `/admin/kitchen` — Live kitchen orders view
- `/admin/tables` — Table management
- `/admin/settings` — Settings

### API Routes (`/app/api/`)

All database access goes through Next.js API routes — no direct Supabase calls from the browser:

| Route | Method | Purpose |
|---|---|---|
| `/api/getall/[db]` | GET | Fetch all rows from a Supabase table |
| `/api/single/[db]?id=` | GET | Fetch one row |
| `/api/upsert` | POST | Insert or update a row |
| `/api/delete/[db]?id=` | DELETE | Delete a row |
| `/api/updateorder` | PUT | Update order status |
| `/api/signin` | POST | Authenticate admin |
| `/api/signout` | POST | Log out |
| `/api/getSession` | GET | Read current session |
| `/api/qr/[table]` | GET | Generate QR code image for a table |

The `[db]` dynamic segment is the Supabase table name (e.g. `Menu`, `Orders`, `Tables`).

There is also a generic `PUT /api/update` route for partial updates (used by reservations status changes), and `PUT /api/account` for changing the authenticated user's password.

### Supabase Clients (`/lib/supabase/`)

- `client.ts` — Browser-side client (for real-time or client component use)
- `server.ts` — Server-side client (used in API routes and Server Components)
- `proxy.ts` — Session updater used by the middleware

### State Management (`/lib/store/`)

- `useOrderStore.ts` — Zustand store for the customer's current order; persisted to `localStorage`
- `useNotification.ts` — Zustand store for ephemeral toast-style notifications

### Service Layer (`/lib/services/items.ts`)

Axios-based helper that wraps the API routes above; used by Client Components in the admin panel.

### Authentication Flow

This project uses **Next.js 16**, which renamed the middleware convention to `proxy.ts` (root). The file exports `proxy()` (not `middleware()`). It calls `updateSession` from `lib/supabase/proxy.ts` which handles session refresh and route protection. Public routes: `/`, `/login`, `/reserve`, `/api/signin`, `/api/upsert`, and `/menu/[number]`. All `/admin/**` routes redirect to `/login` if not authenticated.

### Supabase Tables

| Table | Key columns |
|---|---|
| `Menu` | id, name, description, price, category, visibility (`available`/`hidden`) |
| `Orders` | id, table, items (jsonb), note, created_at, status (`in process`/`completed`), status_pay (`pending`/`paid`), completed_at |
| `Tables` | id, number, area, capacity, status (`available`/`not available`/`out of service`), qr |
| `Settings` | id (always 1), name, phone, email, address |
| `Reservations` | id, name, phone, date, time, people, note, status (`pending`/`confirmed`/`cancelled`), created_at |

### UI

Components use **shadcn/ui** (style: "new-york") with Tailwind CSS. The `components.json` config maps aliases: `@/components/ui` for primitives, `@/lib/utils` for `cn()`. Dark/light/system themes are handled via `next-themes`.

QR code generation (`/api/qr/[table]`) uses the `qrcode` library plus `sharp` for compositing a header image, QR code, and table label into a single PNG.

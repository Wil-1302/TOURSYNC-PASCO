# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Dev server → http://localhost:3000 (uses Turbopack)
npm run build     # Production build
npm start         # Start production server
npm run lint      # Run ESLint
```

No test suite is configured.

## Environment variables

Create `.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=
```

## Architecture

TourSync is a PWA SaaS for tourism operators. The core architectural pattern is **offline-first**: all writes go to Dexie (IndexedDB) first, then sync to Supabase when connectivity is restored.

### Data flow

1. User action → write to `db` (Dexie/IndexedDB) with `syncStatus: "pending"`
2. On reconnection → read pending records, push to Supabase, mark as `syncStatus: "synced"`

### Key files at root level

- `types.ts` — shared interfaces: `Tour`, `Visitor`, `SyncStatus`, `KPIData`
- `db.ts` — Dexie database class `TourSyncDB` with `tours` and `visitors` tables (currently at schema version 2)
- `supabase.ts` — Supabase client singleton (uses `NEXT_PUBLIC_SUPABASE_*` env vars)

### App routes (`app/`)

- `/` (`app/page.tsx`) — Dashboard with KPI cards and sync indicator; all UI components (SyncIndicator, KPICard) are defined inline in the file
- `/tours` (`app/tours/page.tsx`) — Tour listing with visitor registration; writes to Dexie on each registration
- `/offline` (`app/offline/page.tsx`) — Static fallback served by the service worker when offline

### PWA layer (`public/`)

- `sw.js` — Manual service worker: cache-first for static assets, network-first with offline fallback for navigation. **Bump `CACHE_VERSION` on each deploy** to invalidate old caches.
- `manifest.json` — PWA manifest (standalone display, Spanish locale)

### Path alias

`@/*` resolves to the repository root (configured in `tsconfig.json`). Use `@/db`, `@/types`, `@/supabase` to import root-level modules.

### Multi-tenancy

All records carry a `tenantId` field. The current demo hardcodes `"tenant-demo"`.

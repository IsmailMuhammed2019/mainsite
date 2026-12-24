# Quantum Space Dynamics website

Next.js (App Router), TypeScript, Tailwind CSS and Zustand.

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_API_BASE_URL
npm run dev
```

Before you push: `npm run lint`, `npm run typecheck` and `npm run build`.

## Structure

| Folder | What goes in it |
| --- | --- |
| `src/app` | Pages, layout, fonts and `globals.css` (design tokens) |
| `src/components` | `ui` for building blocks, `patterns`, `layout`, `sections` and `forms` for shared parts, then one folder per page |
| `src/constants` | All page content |
| `src/services` | All API calls. `http` holds the reusable fetch client |
| `src/store` | The Zustand store, one file per slice |
| `src/hooks` | Shared React hooks |
| `src/types` | Every type, interface and enum |
| `src/utils` | Pure helper functions |
| `src/config` | Environment variables |

Data flows one way: component → store action → service → `httpClient`.
ESLint fails if UI code imports a service, if anything outside
`src/services/http` calls `fetch`, or if a type, interface or enum is
declared outside `src/types`.

## Adding an API call

1. Add the path to `src/services/endpoints.ts` and the payload interface to `src/types/interfaces/api.ts`.
2. Add a `*.service.ts` file that uses `httpClient`.
3. Add a slice in `src/store/slices` that calls the service, add its interface to `AppStore` in `src/types/aliases`, and spread it in `src/store/index.ts`.
4. Use it with `useAppStore((state) => state.yourAction)`.

For a second API, call `createHttpClient({ baseUrl })` again.

## Forms

The forms send JSON to these paths under `NEXT_PUBLIC_API_BASE_URL`. Any 2xx
response counts as success. The API must allow requests from the site's origin.

- `POST /contact`: `ContactPayload`
- `POST /waitlist`: `WaitlistPayload`

## Before launch

Text in `[SQUARE BRACKETS]` is waiting for real details. List what is left with:

```bash
grep -rn "\[[A-Z]" src/constants
```

# preact

Preact SSR + hydration MPA benchmark app aligned to the ecommerce route set used by the other framework demos.

## Routes

- `/`
- `/games`
- `/games/:slug`
- `/sets/:slug`
- `/cards/:id`
- `/search`
- `/sellers`
- `/sellers/:slug`
- `/cart`

## Commands

```sh
npm run dev
npm run typecheck
npm run build
npm run start:node
npm run start:pm2r
npm run start:watt
```

## Notes

- The server entrypoint is `server/server.ts`.
- Route mapping is configured in `server/routes/routes.ts`.
- Shared benchmark data lives in `data/*.json` and is loaded via `server/lib/db.ts`.
- This app is deployed in benchmark orchestration with Node + PM2 variants.
- `start:watt` is included for experimentation, but the preact Watt variant is currently disabled in benchmark orchestration due runtime incompatibilities observed during smoke testing.

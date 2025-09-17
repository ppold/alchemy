# SolidStart on Cloudflare with Alchemy

This example demonstrates deploying a SolidStart application to Cloudflare Workers using Alchemy.

## Features

- SolidStart with SSR on Cloudflare Workers
- File-based routing
- API routes
- Cloudflare KV integration
- Environment secrets

## Getting Started

1. Install dependencies:
```bash
bun install
```

2. Run locally:
```bash
bun run dev
```

3. Deploy to Cloudflare:
```bash
bun run deploy
```

4. Tear down:
```bash
bun run destroy
```

## Project Structure

- `src/routes/` - File-based routes
- `src/routes/api/` - API endpoints
- `alchemy.run.ts` - Infrastructure configuration
- `app.config.ts` - SolidStart configuration
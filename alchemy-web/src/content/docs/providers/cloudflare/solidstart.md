---
title: SolidStart
description: Learn how to deploy SolidStart applications to Cloudflare Workers using Alchemy for modern web development.
---

Deploy a SolidStart application to Cloudflare Workers with automatically configured defaults.

## Configuration

In your `app.config.ts`, use the alchemy plugin to enable Cloudflare development features:

```ts
import { defineConfig } from "@solidjs/start/config";
import alchemy from "alchemy/cloudflare/solidstart";

export default defineConfig({
  server: {
    preset: "cloudflare_module",
    cloudflare: {
      nodeCompat: true,
    },
    compatibilityDate: "2024-09-19",
  },
  vite: {
    plugins: [alchemy()],
    build: {
      rollupOptions: {
        external: ["cloudflare:workers"],
      },
    },
  },
});
```

The alchemy plugin configures:
- Cloudflare bindings access during development
- Miniflare integration for local testing
- Proper Node.js compatibility settings

## Minimal Example

```ts
import { SolidStart } from "alchemy/cloudflare";

const app = await SolidStart("my-app");
```

## With Custom Build Command

```ts
import { SolidStart } from "alchemy/cloudflare";

const app = await SolidStart("my-app", {
  build: "bun run test && bun run build:production",
});
```

## With Database Binding

```ts
import { SolidStart, D1Database } from "alchemy/cloudflare";

const database = await D1Database("my-db", {
  name: "my-db",
});

const app = await SolidStart("my-app", {
  bindings: {
    DB: database,
  },
});
```

## With Environment Variables

```ts
import { SolidStart } from "alchemy/cloudflare";

const app = await SolidStart("my-app", {
  bindings: {
    API_KEY: alchemy.secret(process.env.API_KEY),
  },
  vars: {
    NODE_ENV: "production",
    APP_ENV: "staging",
  },
});
```

## Bind to a Worker

```ts
import { Worker, SolidStart } from "alchemy/cloudflare";

const app = await SolidStart("my-app");

await Worker("my-worker", {
  name: "my-worker",
  script: "console.log('Hello, world!')",
  bindings: {
    APP: app,
  },
});
```

## With Transform Hook

The transform hook allows you to customize the wrangler.json configuration:

```ts
await SolidStart("my-app", {
  wrangler: {
    transform: (spec) => ({
      ...spec,
      vars: {
        ...spec.vars,
        CUSTOM_VAR: "value",
      },
    }),
  },
});
```
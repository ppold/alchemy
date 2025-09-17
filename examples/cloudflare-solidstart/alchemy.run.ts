import alchemy from "alchemy";
import { KVNamespace, SolidStart } from "alchemy/cloudflare";

const app = await alchemy("cloudflare-solidstart");

export const kv = await KVNamespace("kv", {
  title: `${app.name}-${app.stage}-kv`,
  adopt: true,
});

export const website = await SolidStart("website", {
  name: `${app.name}-${app.stage}-website`,
  bindings: {
    KV: kv,
    TEST_SECRET_VALUE: alchemy.secret("test-secret-value"),
  },
  adopt: true,
  url: true,
  dev: {
    command: "vinxi dev --port 5006",
  },
});

console.log({
  url: website.url,
});

if (process.env.ALCHEMY_E2E) {
  const { test } = await import("./test/e2e.js");
  await test({
    url: website.url,
    env: { TEST_SECRET_VALUE: "test-secret-value" },
  });
}

await app.finalize();

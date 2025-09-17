import { getPackageManagerRunner } from "../../util/detect-package-manager.ts";
import type { Assets } from "../assets.ts";
import type { Bindings } from "../bindings.ts";
import { Website, type WebsiteProps } from "../website.ts";
import type { Worker } from "../worker.ts";

export interface SolidStartProps<B extends Bindings> extends WebsiteProps<B> {}

export type SolidStart<B extends Bindings> = B extends { ASSETS: any }
  ? never
  : Worker<B & { ASSETS: Assets }>;

/**
 * Deploy a SolidStart application to Cloudflare Workers.
 *
 * @example
 * // Deploy a basic SolidStart application
 * const app = await SolidStart("my-app");
 *
 * @example
 * // Deploy with Cloudflare bindings
 * const kv = await KVNamespace("cache");
 * const app = await SolidStart("my-app", {
 *   bindings: { CACHE: kv }
 * });
 */
export async function SolidStart<B extends Bindings>(
  id: string,
  props?: Partial<SolidStartProps<B>>,
): Promise<SolidStart<B>> {
  const runner = await getPackageManagerRunner();

  return await Website(id, {
    ...props,
    build: props?.build ?? `${runner} vinxi build`,
    dev: props?.dev ?? `${runner} vinxi dev`,
    spa: false,
    noBundle: props?.noBundle ?? true,
    compatibility: "node",
    compatibilityFlags: ["nodejs_compat", ...(props?.compatibilityFlags ?? [])],
    entrypoint: props?.entrypoint ?? ".output/server/index.mjs",
    assets: props?.assets ?? ".output/public",
  });
}

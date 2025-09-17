import type { APIEvent } from "@solidjs/start/server";

export async function GET({ nativeEvent }: APIEvent) {
  const env = nativeEvent.context.cloudflare?.env;

  return new Response(
    JSON.stringify({
      message: "Hello from SolidStart on Cloudflare!",
      hasKV: !!env?.KV,
      secretPresent: !!env?.TEST_SECRET_VALUE,
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
}

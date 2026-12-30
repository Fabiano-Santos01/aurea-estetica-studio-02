// Server-only configuration for Vercel Functions.
// Cloudflare Worker bindings (D1, R2, KV and Durable Objects) are not
// available in this deployment. Configure secrets in Vercel Project Settings
// > Environment Variables and read them from process.env here.

type AppEnv = {
  HF_ENV?: string;
  APP_SLUG?: string;
};

export function bindings(): AppEnv {
  return {
    HF_ENV: process.env.HF_ENV,
    APP_SLUG: process.env.APP_SLUG,
  };
}

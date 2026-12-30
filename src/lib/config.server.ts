import process from "node:process";

// Server-only configuration. The .server.ts suffix prevents Vite from
// bundling this file into the client. Never expose secrets with a VITE_ prefix.
// On Vercel, configure values under Project Settings > Environment Variables
// and read them from process.env inside server-side handlers.

export function getServerConfig() {
  return {
    nodeEnv: process.env.NODE_ENV,
    appSlug: process.env.APP_SLUG,
    // Add server-only values here as needed, e.g. DATABASE_URL or API keys.
  };
}

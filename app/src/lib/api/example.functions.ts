import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";

// Example server function using Vercel server-side environment variables.
export const getGreeting = createServerFn({ method: "POST" })
  .validator(z.object({ name: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { HF_ENV, APP_SLUG } = bindings();
    return {
      greeting: `Hello, ${data.name}!`,
      env: HF_ENV ?? process.env.NODE_ENV ?? "unknown",
      app: APP_SLUG ?? "",
    };
  });

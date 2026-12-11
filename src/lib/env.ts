import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  SUPABASE_URL: z.string().url(),
  SUPABASE_SECRET_KEY: z.string().min(1),
});

let hasLoggedProjectHost = false;

export function getServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
  });

  if (!parsed.success) {
    const invalidVariables = [
      ...new Set(parsed.error.issues.map((issue) => issue.path[0]).filter(Boolean)),
    ];
    throw new Error(
      `Missing or invalid server environment variables: ${invalidVariables.join(", ")}`,
    );
  }

  if (process.env.NODE_ENV === "development" && !hasLoggedProjectHost) {
    console.info(`[supabase] connected to ${new URL(parsed.data.SUPABASE_URL).host}`);
    hasLoggedProjectHost = true;
  }

  return parsed.data;
}

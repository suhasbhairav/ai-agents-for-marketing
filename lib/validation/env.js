import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().optional().default(""),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().default(""),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default(""),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().optional().default(""),
  CLERK_SECRET_KEY: z.string().optional().default(""),
  OPENAI_API_KEY: z.string().optional().default(""),
  OPENAI_MODEL: z.string().default("gpt-5-mini"),
  HUBSPOT_ACCESS_TOKEN: z.string().optional().default(""),
  HUBSPOT_PORTAL_ID: z.string().optional().default(""),
  CRON_SECRET: z.string().optional().default(""),
  ENCRYPTION_KEY: z.string().optional().default(""),
  DEMO_MODE: z.string().default("true"),
  LOG_LEVEL: z.string().default("info"),
});

export function getEnv() {
  return envSchema.parse(process.env);
}

export function isDemoMode() {
  return getEnv().DEMO_MODE !== "false";
}

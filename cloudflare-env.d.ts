/// <reference types="@cloudflare/workers-types" />

interface CloudflareEnv {
  DB?: D1Database;
  ASSETS?: Fetcher;
  ADMIN_API_KEY?: string;
  INQUIRY_WEBHOOK_URL?: string;
}

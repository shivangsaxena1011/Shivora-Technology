import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig({});
// Use `build:next` so `npm run build` can invoke `opennextjs-cloudflare build`
// (required by Cloudflare Workers Builds CI) without infinite recursion.
config.buildCommand = "npm run build:next";

export default config;

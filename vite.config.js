import { defineConfig } from "vite";

// Keep every font and image as its own file, so the content security policy
// in vercel.json never has to allow inline data.
export default defineConfig({ build: { assetsInlineLimit: 0 } });

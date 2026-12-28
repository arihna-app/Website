import { defineConfig } from "vite";

// Keep every font and image as its own file, so the content security policy
// in vercel.json never has to allow inline data.
export default defineConfig({
  plugins: [
    {
      // Vite drops this attribute when it is written in index.html. It makes the page wait for
      // the small script, so the Arabic name never shows for a moment before it draws itself.
      name: "script-before-first-paint",
      transformIndexHtml: {
        order: "post",
        handler: (html) =>
          html.replace(
            /<script type="module"(?=[^>]*(motion|index)[^>]*\.js)/,
            '$& blocking="render"',
          ),
      },
    },
  ],
  build: { assetsInlineLimit: 0 },
});

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import UnoCSS from "@unocss/astro";
import icon from "astro-icon";
import solidJs from "@astrojs/solid-js";
import { remarkReadingTime } from "./src/lib/remark-reading-time.mjs";
import vercel from "@astrojs/vercel";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  site: "https://samxweb.dev/",
  integrations: [
    sitemap(),
    solidJs(),
    UnoCSS({
      injectReset: true,
    }),
    icon(),
  ],
  markdown: {
    processor: unified({ remarkPlugins: [remarkReadingTime] }),
  },
  output: "server",
  adapter: vercel(),
});

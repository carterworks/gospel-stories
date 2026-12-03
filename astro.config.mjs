import { defineConfig, fontProviders } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  fonts: [
    {
      name: "Libre Baskerville",
      cssVariable: "--font-libre-baskerville",
      provider: fontProviders.fontsource(),
      weights: ["400 700"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
  ],
  markdown: {
    processor: satteri(),
  },
});

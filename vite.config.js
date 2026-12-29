import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-sharing",
      transformIndexHtml(html) {
        if (!domain || !/^[a-z0-9.-]+$/i.test(domain)) return html;
        const origin = "https://" + domain;
        return {
          html: html.replace('"/share.jpg"', '"' + origin + '/share.jpg"'),
          tags: [
            { tag: "link", attrs: { rel: "canonical", href: origin + "/" } },
            {
              tag: "meta",
              attrs: { property: "og:url", content: origin + "/" },
            },
          ],
        };
      },
    },
  ],
});

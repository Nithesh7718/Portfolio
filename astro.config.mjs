import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` when you attach your custom .dev or .me domain.
export default defineConfig({
  site: 'https://nithesh-portfolio.vercel.app',
  output: 'static',
  integrations: [sitemap()],
});

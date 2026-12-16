import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://abhinavfineart.com', integrations: [sitemap()] });

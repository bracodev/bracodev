import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bracodev.github.io',
  base: '/bracodev',
  output: 'static',
  trailingSlash: 'never',
  server: {
    port: 4040
  },
  prefetch: false,
  build: {
    format: 'file'
  }
});
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 第 4 仓（古诗词），base 固定为 /TCM-Ancient-Books-4。
export default defineConfig({
  site: 'https://boossu.github.io',
  base: '/TCM-Ancient-Books-4',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});

import { defineConfig } from 'astro/config';
import siteIndex from './src/family/site-index.mjs';
export default defineConfig({ integrations: [siteIndex()],
  site: (process.env.SITE_ORIGIN || 'https://sahiljangra12.github.io').replace(/^http:/, 'https:'),
  base: process.env.BASE_PATH || '/bodh-foundry',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 }, worker: { format: 'es' } },
  devToolbar: { enabled: false },
});

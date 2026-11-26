// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://enzomt2005.github.io',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'es', 'ca'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});

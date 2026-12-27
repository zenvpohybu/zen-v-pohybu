// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: po nasazení na vlastní doménu upravte `site` i odkaz v public/robots.txt
export default defineConfig({
  site: 'https://zenvpohybu.cz',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        page !== 'https://zenvpohybu.cz/' &&
        page !== 'https://zenvpohybu.cz/ochrana-osobnich-udaju/' &&
        !page.endsWith('/dekujeme/') &&
        !page.endsWith('/thank-you/') &&
        !page.endsWith('/admin/'),
      i18n: {
        defaultLocale: 'cs',
        locales: {
          cs: 'cs-CZ',
          en: 'en-GB',
        },
      },
    }),
  ],
});

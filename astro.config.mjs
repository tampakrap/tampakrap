// @ts-check
import { defineConfig } from 'astro/config';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  i18n: {
      defaultLocale: 'en',
      locales: ['en', 'cs', 'el'],
      routing: {
          prefixDefaultLocale: true
      }
  },

  integrations: [icon()]
});
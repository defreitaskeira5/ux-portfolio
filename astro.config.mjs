// @ts-check
import { defineConfig } from 'astro/config';

// Static multi-page site. Every page and project gets its own URL.
export default defineConfig({
  // TODO(stage 14): set the real domain once hosting is decided.
  // site: 'https://example.com',
  i18n: {
    // English is the main language at /, Spanish lives under /es/ (docs/decisions.md).
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});

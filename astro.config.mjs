// @ts-check
import { defineConfig } from 'astro/config';

// Static multi-page site. Every page and project gets its own URL.
export default defineConfig({
  // Hosted on GitHub Pages (Keira, 15 December 2026). The publisher sets SITE_BASE=/ux-portfolio;
  // local builds and the private preview keep the site at the root.
  site: 'https://defreitaskeira5.github.io',
  base: process.env.SITE_BASE || '/',
  i18n: {
    // English is the main language at /, Spanish lives under /es/ (docs/decisions.md).
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});

// Facts the whole site shares. Source: docs/decisions.md.
export const site = {
  name: 'Keira de Freitas',
  role: 'UX/UI Designer',
  email: 'keira@defreitas.es',
  linkedin: 'https://www.linkedin.com/in/keiradefreitas',
  // WhatsApp chat link (Keira). The number stays behind the button, never shown as text.
  whatsapp: 'https://wa.me/34648418687',
  cv: '/cv/keira-de-freitas-cv.pdf',
  // Which project the Home "Latest Work" feature shows. Independent of Work order.
  featuredProject: 'shark',
  // Labels come from src/i18n/ui.ts so they switch with the language.
  nav: [
    { key: 'nav.work', href: '/work' },
    { key: 'nav.about', href: '/about' },
    { key: 'nav.contact', href: '/#contact' }, // no Contact page: goes to "Let's talk" on Home (Keira, stage 10)
  ] as const,
};

# Keira de Freitas · UX Portfolio

Personal portfolio of Keira de Freitas, UX/UI designer based in Madrid. Work in progress.

Built with [Astro](https://astro.build). To run it locally: `npm install`, then `npm run dev`. To build the static site: `npm run build` (output in `dist/`).

The site is in English (main, at `/`) and Spanish (at `/es/`). Interface text lives in `src/i18n/ui.ts`. Projects live in `src/content/projects/en/` and `src/content/projects/es/`, one Markdown file per project and language. Page layouts are shared in `src/views/`. Shared facts (email, LinkedIn, featured project) live in `src/data/site.ts`.

- `CLAUDE.md`: instructions for Claude, including the order of authority between Keira's documents and the design skills.
- `PRODUCT.md`: product context used by the Impeccable design skill.
- `docs/`: Keira's portfolio documentation. `docs/decisions.md` records decisions that override older documents.
- `.claude/skills/` and `.claude/agents/`: design and quality skills used while building (Impeccable, Anthropic frontend-design, Taste Skill, and selected wshobson/agents skills), each with its original licence.

# Portfolio Structure

## 1. Purpose & Structural Principles

This document defines the information architecture, page hierarchy, content structure, and navigation of my portfolio. It works alongside:

- **about me.md** — my background, experience, skills, and career direction.
- **design.direction.md** — the visual identity, art direction, typography, colour palette, layout principles, and interaction style.
- **website structure.md** — the overall website concept and initial page descriptions.
- **projects & case studies.md** — the source information for each project and the accuracy rules for presenting my contribution.

The portfolio should feel like a personal, visually distinctive design experience rather than a conventional online CV. The structure should make it easy for recruiters and design teams to understand who I am, explore my work, and follow the thinking behind each project.

**Core principles**

- Lead with a strong visual impression, then reveal information progressively as visitors scroll.
- Make the work easy to discover without making the Home page feel like a conventional project grid.
- Give every project its own dedicated case-study page.
- Use storytelling to explain the journey from context and problem to research, decisions, solution, and learning.
- Keep the structure consistent across projects while allowing sections to adapt to the evidence and process available for each one.
- Make it easy to add future projects without redesigning the website.
- Never invent project details, responsibilities, research findings, metrics, or outcomes.

## 2. Sitemap & URL Structure

The website is a multi-page portfolio with the following structure:

- **Home** — `/`
- **Work** — `/work`
- **About** — `/about`
- **Contact** — `/contact`
- **Individual case studies**
    - Shark — `/work/shark`
    - TroostOnline — `/work/troostonline`
    - Future projects — `/work/[project-slug]`

Each case study must have its own shareable URL. The Work page is the central project overview and links to the individual case studies.

## 3. Global Navigation & Footer

### Main Navigation

Use a consistent navigation across all pages:

- Brand name or personal logo on the left, linking to Home.
- Work.
- About.
- Contact.

The navigation should follow the visual direction in `design.direction.md`: minimal, editorial, and unobtrusive, with a sticky header and a subtle translucent warm-cream background where appropriate.

### Global Footer

Use the same footer across every page. It should include:

- My name or brand mark.
- Email address.
- LinkedIn link.
- Copyright notice.
- A short personal phrase or sign-off. The final wording is still to be decided.

The footer should feel like a considered part of the design, not a generic template element.

## 4. Home Page

### Purpose

Home should create a memorable first impression through a visually led experience. It should not immediately look like a conventional portfolio page or place a project grid in the first screen.

The experience should take inspiration from the confident, immersive, editorial presentation of DEPT®, while retaining my own warm editorial identity and crafted details.

### Section 1 — Immersive Hero

The hero is the main first-screen experience and should be strongly visual.

**Content:**

- A distinctive visual element that occupies most of the initial viewport.
- A short, personal introduction that communicates who I am and what I do.
- A clear **“Check out my work”** CTA linking to `/work`.

**Visual implementation:**

- The visual medium is intentionally undecided. It could be a video, an animation, or a bespoke graphic composition.
- The final choice should be explored in relation to the design direction and practical performance constraints.
- Text should be integrated or layered over the visual in a readable, intentional way.
- The hero should feel immersive without becoming cluttered or making the introduction difficult to read.
- Fine golden shimmer or evening-light accents may be used here, in line with the rule that these details are exclusive to the Homepage.

### Section 2 — Latest Work

This section appears after the visitor scrolls beyond the initial hero. It should not compete with the first impression.

Feature **Shark** as the main selected project for the initial version of the portfolio.

**Content:**

- A medium-sized project image or visual preview.
- Project name: Shark.
- A very short description explaining the project.
- A discreet **“Read more”** text link leading to `/work/shark`.

This should feel like an editorial feature or banner, not a full copy of the Work gallery. The featured project can change as the portfolio grows.

### Section 3 — Contact

Include a contact invitation near the bottom of Home, before the global footer.

**Content:**

- A short, warm invitation to connect.
- A link to the dedicated Contact page.
- Direct email and LinkedIn access where appropriate.

Do not force additional sections onto Home simply to make it longer. The visual hero, Latest Work, and contact invitation are the key structural elements. Any additional introduction or content should only be included if it improves the experience and does not dilute the visual focus.

## 5. Work Page

### Purpose

Work is a clean, visual overview of all current projects. Visitors should immediately understand that there are several projects to explore and be able to open each one.

The page should feel simpler and quieter than Home. The visual identity remains consistent, but the project work becomes the focus.

### Layout

- Use an **asymmetric, editorial two-column composition**.
- Vary image sizes and placement to create visual rhythm rather than using a rigid grid of identical cards.
- Keep generous spacing and clear separation between projects.
- On mobile, adapt to a single-column vertical layout while preserving the editorial feel.
- Do not add category filters. The initial portfolio contains a small, curated number of projects, so filters would add unnecessary complexity.
- Build the project list so new projects can be added later without changing the overall layout or component structure.

### Project Order

Use a manually controlled order rather than automatically sorting by date. The initial order is:

1. **Shark** — the main individual graduation project and the most substantial end-to-end case study.
2. **TroostOnline** — a collaborative project focused on the Light a Star concept and the initial website structure and wireframes.
3. **Future project** — add the project currently expected to be completed in January once its content and visuals are ready.

The order can be changed as the portfolio develops.

### Project Tile Structure

Each project tile should contain:

1. **Project image:** the main visual element and preview of the work.
2. **Project name:** always visible directly beneath the image.
3. **Read more link:** a discreet text link beneath or near the project name. Avoid a large button.
4. **Hover overlay:** on desktop, hovering over the image should reveal a subtle dark overlay containing:
    - Project discipline or focus, such as UX Design, UX Strategy, or UX Design & Branding.
    - Project year.
    - Project duration only if it fits naturally and adds useful context.

The overlay must not replace the project name. The name remains visible below the image at all times.

The image/tile and the Read more link should both lead to the relevant case-study page.

**Important content rule:** Do not use Academic, Professional, or Personal as the visible project categories. Labels should describe the actual design discipline or focus of the project.

### Interaction & Accessibility

- Hover effects are for pointer devices. On touch devices, the relevant project information must remain accessible without hover.
- Provide clear keyboard focus states and make project links usable with a keyboard.
- Keep overlays readable and avoid hiding important information behind interaction.
- Use descriptive link labels and meaningful image alternative text.

## 6. Individual Case Study Pages

### Purpose

Each project has a dedicated page that tells the story of the work. The case study should help visitors understand the context, the problem, my contribution, the decisions made throughout the process, and what the project achieved.

The storytelling should feel natural: a client, organisation, or user need presents a challenge; I investigate it; research reveals insights; those insights guide ideation and design; the proposed solution is tested and refined; and the case study closes with the outcome and reflection.

### Shared Case Study Structure

Use the following as the default narrative framework:

1. **Project Introduction / Overview**
    - Project title.
    - Short project summary.
    - Client, organisation, institution, or project context where relevant.
    - Year and timeline, where known.
    - Project discipline or focus.
    - My role and whether the work was individual or collaborative.
    - A strong opening project visual.
2. **Context & Challenge**
    - Who the organisation, client, or target audience is.
    - Relevant background.
    - The situation or opportunity that led to the project.
    - The problem or challenge to address.
    - Why the problem matters.
3. **My Role & Team**
    - My responsibilities.
    - Collaborators, stakeholders, supervisors, or external experts where relevant.
    - How responsibilities were shared.
    - What I personally contributed and what was created by others.
4. **Research & Discovery**
    - Research objectives and questions.
    - Methods used.
    - Participants or sources, where appropriate and documented.
    - Important observations and findings.
    - Relevant research artefacts or visuals.
5. **Key Insights & Problem Definition**
    - The most important insights.
    - User needs, behaviours, pain points, or opportunities.
    - How the findings shaped the design challenge.
    - Problem statement, goals, or How Might We question where applicable.
6. **Ideation & Concept Development**
    - How possible solutions were explored.
    - Ideas, sketches, workshops, concept alternatives, or prioritisation.
    - Why a particular direction was selected.
    - How research insights informed the concept.
7. **Design & Prototyping**
    - Information architecture, flows, wireframes, interaction design, visual design, or prototypes, as relevant.
    - Important design decisions and their rationale.
    - Iterations and alternatives where they help explain the process.
    - Clear identification of which artefacts I created and which were produced by collaborators.
8. **Testing & Iteration**
    - What was tested and why.
    - Testing methods and participants, where documented.
    - Main feedback and findings.
    - Changes made in response.
    - If testing did not take place, do not create a testing section that implies it did. Explain the actual validation or feedback process, if any.
9. **Final Solution**
    - What the final concept, design, prototype, or deliverable consists of.
    - How it responds to the original challenge and key insights.
    - Final screens, mockups, flows, or other relevant visuals.
    - The maturity of the outcome: concept, prototype, handoff, live implementation, or launched product.
10. **Outcome, Learning & Next Steps**
    - Documented outcomes and results.
    - What worked and what remains unresolved.
    - What I learned.
    - What I would improve or explore next.
    - Future opportunities, where relevant.

### Flexibility Rules

The framework is a storytelling guide, not a mandatory checklist.

- Keep the overall narrative consistent, but adapt the sections to the actual project.
- Include only stages that genuinely happened and can be supported by project evidence.
- Combine sections when the project is small or when separating them would create repetition.
- Omit sections that do not apply. For example, a project without wireframes should not have a wireframing section just to match another case study.
- A project may have a different process, number of iterations, or level of fidelity.
- Do not invent missing research, testing, metrics, outcomes, or deliverables.
- Explain the reason behind important decisions rather than simply listing activities.
- Use visuals to support the narrative, with concise text that gives each visual context.
- Make individual and collaborative contributions explicit throughout.

### Case Study Navigation

At the end of each case study, include:

- A clear option to return to **Work**.
- A **More Projects** or **Explore More Work** section linking to other case studies.

The final wording of this section can be decided during copywriting. Avoid presenting the current project as its own recommendation.

### Case Study Visual Treatment

- Prioritise readability and a calm editorial reading experience.
- Use clear heading hierarchy, generous spacing, and a comfortable text measure.
- Alternate explanatory text with relevant process visuals where appropriate.
- Use the established warm cream, stone, burgundy, plum, and charcoal palette.
- Keep the fine golden Homepage accents off case-study pages.
- Avoid unnecessary animation that interrupts reading or distracts from the work.

## 7. About Page

### Purpose

About should introduce me as a person and emerging UX/UI designer. It should combine a concise personal introduction with a distinctive visual explanation of my international background.

### Section 1 — Personal Introduction

Include:

- A personal photograph.
- A short, authentic text introducing who I am, my background, and my direction in UX/UI.
- A clear **Download CV** action linked to the current CV file.

The introduction should be concise and personal. The full professional background and skills do not need to be repeated in their entirety if the page becomes too long.

### Section 2 — International Journey: Interactive Globe

Include a compact 3D globe as a supporting visual element. It should be distinctive but must not take over the entire page or compete with the introduction.

**Locations to highlight:**

- Madrid.
- Copenhagen.
- Amsterdam.
- Leeuwarden.
- My current location/base, with the exact label and description confirmed before publication if it is not already clear from the final content.

**Interaction:**

- The globe rotates slowly by default so visitors can recognise that it is interactive.
- Visitors can manually rotate it by dragging with the mouse on desktop.
- Each highlighted location uses a contrasting accent colour so it is easy to identify.
- Hovering over a location reveals a short text description of my connection to that place, such as studies, Erasmus, internship, or current base.
- On touch devices, visitors should be able to tap a location to reveal its description.

**Design and performance:**

- Keep the globe relatively small and integrated into the page layout.
- Use subtle motion rather than fast or distracting rotation.
- Ensure the text descriptions are also accessible without interacting with the 3D element.
- Provide a simplified or static fallback for devices that cannot support the 3D experience or when reduced motion is preferred.
- The globe must not make the page unnecessarily slow or difficult to use.

## 8. Contact Page

### Purpose

Provide a dedicated, easy-to-find contact destination. This follows a familiar portfolio convention and gives visitors a direct way to reach me.

### Content

- A short, warm invitation to get in touch.
- My email address, clearly visible and clickable.
- My LinkedIn profile link.
- Any additional professional contact details only if I decide to include them.

Keep the page simple and consistent with the overall visual identity. Do not add a complicated contact form unless there is a clear reason to do so.

The Home page also includes a separate contact section near the bottom, so visitors can find contact information without navigating to the dedicated page.

## 9. Responsive Behaviour

The structure must work across desktop, tablet, and mobile.

### Desktop

- Immersive visual hero on Home.
- Asymmetric two-column Work gallery.
- Hover overlays on project imagery.
- Full interactive globe with mouse dragging on About.
- Sticky navigation and consistent footer.

### Tablet

- Preserve the editorial layout where space allows.
- Adjust column proportions, image sizes, and spacing to avoid cramped cards.
- Keep all navigation and project information accessible.

### Mobile

- Convert the Work gallery into a single-column layout.
- Do not rely on hover to reveal project details; make discipline and year accessible through the tile layout or tap interaction.
- Keep the Home hero visually impactful while ensuring the introduction and CTA remain readable.
- Simplify or provide a static/touch-friendly alternative for the globe.
- Maintain comfortable text sizes, spacing, and tap targets.
- Keep the global navigation and footer clear and usable.

## 10. Content & Asset Requirements

The structure should support the following content types:

- Hero visual asset for Home (final format to be decided).
- Project cover images and supporting project visuals.
- Case-study text and process artefacts.
- Personal portrait.
- Current CV file for download.
- Globe visualisation and location descriptions.
- Email and LinkedIn links.

Do not use generic placeholder content as if it were final. If an asset, description, date, location, or project detail is missing, mark it clearly as pending and ask for the relevant information rather than inventing it.

## 11. Future Scalability

The website should be easy to maintain as new projects are completed.

- New projects should be added through a reusable project data structure or equivalent content system.
- Each project should support its own title, slug, cover image, year, discipline labels, optional duration, short description, and case-study content.
- The Work gallery and Latest Work feature should be updateable without rebuilding page layouts.
- The featured project on Home should be changeable independently of the project order on Work.
- The case-study template should support optional sections and different media types.
- Keep the initial implementation simple and maintainable; do not introduce a complex content management system unless it becomes necessary.

## 12. Relationship Between the Portfolio Documents

If information appears in more than one document, use each document for its intended purpose:

- **about me.md:** factual personal and professional background.
- **design.direction.md:** visual identity and design behaviour.
- **website structure.md:** high-level website concept and page overview.
- **portfolio structure.md:** detailed sitemap, page hierarchy, content order, navigation, and reusable page structures.
- **projects & case studies.md:** factual project information, process evidence, contributions, and outcomes.

When a structural decision is more specific in this document, follow this document for page architecture. For visual decisions, follow `design.direction.md`. For project facts and attribution, follow `projects & case studies.md` and the underlying project evidence. Do not resolve factual gaps by guessing.

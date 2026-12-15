# Decisions

Keira's answers to the documentation audit of 9 December 2026. Where this file conflicts with an older document in `docs/`, this file wins. Add new decisions at the bottom with a date.

## Project labels and categories

- Projects are never labelled or grouped as Academic, Professional or Personal. The context of a project (graduation project, studio project for a client) is explained in the case study introduction.
- Each project shows small discipline labels describing the type of work, for example UX/UI Design, UX Strategy, UX Research. They show the range of skills across projects.
- Labels are not pills or badges. They are small text in a different palette colour, sitting with the project information.
- No filters on the Work page.
- Label typography: normal letter-spacing, not wide-tracked uppercase. To be reviewed once Keira sees it on screen.

Draft labels (Claude drafts, Keira approves on screen):

- Shark: UX Research · UX/UI Design · Visual Identity
- TroostOnline: UX Research · UX Design · Concept Development

## Home page

Follows `portfolio-structure.md`: immersive hero, Latest Work feature (Shark), contact section, global footer. No extra sections unless they clearly improve the page.

## Work page tiles

Follows `portfolio-structure.md`: image, project name always visible below it, discipline labels, a discreet Read more link, and on desktop hover a dark overlay with discipline and year (duration only if it fits). The whole tile is clickable. Information stays reachable on touch and keyboard.

Tile imagery should be eye-catching. Explore flat screens, possibly with a subtle animation or an edited composition. Device mockups are fine as project imagery inside case studies. Case study pages stay calm and readable.

## Timelines

- TroostOnline: November 2025 to January 2026 (six-week design phase within the period).
- Shark: February 2026 to June 2026.

## About page

- Portrait: the studio photo `Foto personal.JPG` is the portrait for now. It may be replaced later.
- CV download: the updated CV (December 2026, email corrected).
- Globe locations. Years are context for Claude and do not need to appear on the site.
  - Leeuwarden, Netherlands: moved here in 2022 for the BSc Communication & Multimedia Design at NHL Stenden University.
  - Copenhagen, Denmark: August to December 2024, Digital Product Development minor at EK (then called KEA), Business Academy Copenhagen, as an Erasmus exchange.
  - Amsterdam, Netherlands: February to July 2025, Visual Designer Intern at KLM Engineering & Maintenance, at the airport.
  - Madrid, Spain: Master's in User Experience for the Design of Digital Products and Services at UDIT, and current base. Madrid stays the base for the start of Keira's career. One marker covers both study and home.

## Experience wording

Use the CV job titles everywhere, so the portfolio, CV and LinkedIn match:

- Social Media Content Creator · NHL Stenden University (December 2025 to July 2026)
- Visual Designer Intern · KLM Engineering & Maintenance (February 2025 to July 2025)

## Contact

- Email: keira@defreitas.es
- LinkedIn: linkedin.com/in/keiradefreitas

## Colour values

- Burgundy: #591627 is the main value, #641B2E for hover and active states.
- Plum: #5B2A63 is the main value, #6E3577 for hover and active states.
- To be reviewed on screen.

## Undecided, use placeholders

Hero concept, brand mark and footer phrase stay open until Keira can see the site. Use clearly marked placeholders and offer a few options. There is no moodboard and the work does not wait for one.

## Naming people and links

- Do not name colleagues, peers or experts. Describe them by role (for example "my colleague", "a childhood trauma expert", "a clinical psychology researcher specialising in social anxiety").
- Name the client or institution: TroostOnline (foundation) and NHL Stenden University of Applied Sciences.
- Exception: the Shark logo may credit Lucia Reinecke by name, only where the logo is shown or discussed.
- Do not link to Figma files, prototypes or the live TroostOnline website. Show final results as images and video on the site.

## Shark attribution

- Keira did essentially the whole project herself: research, strategy, UX, UI, typography, colour palette and visual identity.
- The only part she did not make is the logo, designed by Lucia Reinecke from Keira's brief. Mention this only where the logo appears or is discussed.
- Do not mention the peer who gave occasional UI feedback. The UI options were Keira's.

## TroostOnline attribution

- Team of six students, split into three pairs: marketing (leave out of the case study), branding (colours, tone of voice, typography), and UX (Keira and one colleague).
- Keira and her colleague designed the website's UX: sitemap, wireframes and the high-fidelity designs, using the branding pair's colours and typography.
- Light a Star: the original idea was Keira's. The final concept combines Keira's and her colleague's ideas. Describe it as a joint effort of "my colleague and I". The UX work was roughly 50/50.
- Keira's role in the team included pitching and defending the concept to the client. That was her assigned task because presenting is one of her strengths.
- The high-fidelity Light a Star screens (folder "Light a star design") can be shown as Keira and her colleague's work.
- The live troostonline.nl looks different. The team's designs were handed over as a starting point for a UX designer to refine and test further with children, because the student project only had six weeks. Keira does not know who designed the live site. Do not present the live site as Keira's work, and ask before using screenshots of it.
- Research and testing that happened, without names: an interview with an expert in children's classroom dialogue, questions answered by a childhood trauma expert, a co-creation session with a social worker, a test session with a teacher-training student who had worked in a classroom that experienced loss, and a Kahoot test with a primary school class on 9 January 2026.
- Correction to `projects-and-case-studies.md`: colour and typography came from the branding pair, not from Keira and her colleague. The later visual design was by an unknown designer, not "another designer" who took over the team's UI.

## Future project

Show a clearly marked placeholder tile for the project expected in January 2027, so Keira can see how the Work page looks with three projects.

## Documents

- `website-structure.md` was replaced by the full version Keira supplied on 9 December 2026. Its last line is cut off; `portfolio-structure.md` remains the authority for detailed structure.
- The single Notion export was split into separate files in `docs/`.

## Skills

Installed in `.claude/skills/` and ranked in `CLAUDE.md`: Keira's documents, then Impeccable, then frontend-design, then Taste Skill (on request only).

## Stage 3 (9 December 2026)

- Framework: Astro, chosen by Claude after Keira delegated the technical choice.
- The site currently uses neutral wireframe styling (`src/styles/structure.css`) until the design system is built in stage 5.

## Languages (9 December 2026)

- The site is bilingual: English (main language) and Spanish.
- An EN | ES toggle sits in the top navigation on every page and switches to the same page in the other language.
- English stays the default for visitors and for the docs in `docs/`.
- Visual note (Keira): the EN | ES switch is smaller than the main menu links and sits clearly apart from them, so it reads as a separate control.

## Stage 5: design system (9 December 2026)

- The visual world is pinned by `docs/design-direction.md`, so Impeccable's direction roll was not used. Its detector flags the cream background as a common pattern; it is kept because Keira's brief asks for it. Italic headlines were dropped after the detector flagged them.
- Tokens live in `src/styles/tokens.css`, base styles in `src/styles/base.css`, shared components in `src/styles/components.css`. Fonts are self-hosted.
- Review page: `/design-system` (not linked, not indexed).
- Keira's choices (9 December 2026): fonts Cormorant Garamond (display and section titles, weight 500) with DM Sans (everything else); no italic in headlines; primary button cut corners medium (10px); project tiles with sharp corners.

## Stage 6: navigation and footer (9 December 2026)

- Header: sticky, translucent cream; name as a wordmark placeholder (brand mark still open); Work, About, Contact; EN | ES set apart. On phones a "Menu" button opens a full-height menu that slides down like a curtain.
- Footer on alabaster, centred (Keira): name, phrase, email, LinkedIn, copyright. Phrase chosen by Keira: "Thanks for stopping by. Let's make something thoughtful." / "Gracias por pasarte. Creemos algo con sentido."
- Pages not designed yet use temporary styles in `src/styles/wip.css`; the stage 3 wireframe styles were removed.

## Stage 7: Work page and feedback (9 December 2026)

- Reduce motion (Keira): an underlined text button with no border, placed only in the Home hero, because that is where the motion is. This replaces the fixed bottom-right toggle in design-direction.md. The choice still applies to the whole site, and the system "reduce motion" setting is always respected.
- Work page: asymmetric 12-column layout whose positions repeat every four projects, so new projects slot in by adding a file. Covers come from each project's file (`cover`, `coverAlt`, `coverPosition`). Desktop hover and keyboard focus show the overlay; on touch screens it appears when the tile reaches the middle of the screen. No scroll animations on this page.
- Discipline labels under each tile; the year lives in the overlay.
- Covers: Shark uses mockup-06 (phone on water); TroostOnline uses the Light a Star "read other stars" screen, cropped above the site footer.

## Feedback after stage 7 (9 December 2026)

- Footer (Keira chose option C after comparing three): no large name; "Thanks for stopping by." in the serif (24px, burgundy), "Let's make something thoughtful." in the sans serif (15px, taupe), contact links 14px, copyright 12px, compact spacing (Keira asked for it much smaller). Spanish: "Gracias por pasarte." / "Creemos algo con sentido."
- Work page: each project has a museum-style placard beside the image in the open space with the one or two sentence summary from the project file. No dates on the placard (Keira): they are in the hover overlay. On phones it sits under the project.
- No "·" separators anywhere (Keira finds them AI-looking). Items such as discipline labels are separated by open space only. Page titles use "|".

## Stage 8: Shark case study (9 December 2026)

- Case studies are written as page files in `src/case-studies/<lang>/<slug>.astro`, built from shared blocks in `src/components/case/` (chapter, figure, gallery, pulled quote, film). Project facts (role, context, timeline, disciplines) stay in the project file.
- Shark text follows the agreed credits: experts by role only, logo credited to Lucia Reinecke, no peer named, no prototype links, outcome described as a tested prototype, not a launched app. Test scores shown as documented (4 participants, 6/7 appeal, 5/7 likelihood of use).
- The Shark film never plays on its own; visitors press play.
- Spanish text is a draft for Keira to review.

### Shark case study, revision (9 December 2026)

Keira: the content is right, but the page should sell the final version of Shark, not document the academic process. The page now leads with the product (each step shown beside its final screens), with research and testing as short supporting chapters. The pre-midterm exploration (first journal idea, three early concepts, the midterm itself) is left out. Unused final mockups 01, 03, 04 and 05 are now on the page; the early MVP and iteration 2 galleries were removed. Figma frame labels were cropped from the onboarding and card-creation strips.

### TroostOnline case study (9 December 2026)

Written product-first, like Shark, with Light a Star as the focus and the wider website as a supporting chapter. Sources: projects-and-case-studies.md, the period documentation PDF and the team's design rationale, read with the attribution rules above. New web images taken from the documentation: sitemap, feelings check-in, an early body-map sketch and the board of high-fidelity screens. Left out: the classroom photo from the Kahoot session (children are visible), the persona (stock photo), video and parent pages (placeholder images and text), and the live website. Light a Star screens and wireframes were cropped to remove the site footer and Figma labels. Experts are named by role only; the colleague is "my colleague". Spanish is a draft for Keira to review.
- Correction (Keira, 9 December 2026): the feelings check-in was not used in the final version and Keira did not work on it. Removed from the TroostOnline case study, with its images.
- Every case study now has a "Back to Work" link at the top left, under the header, as well as the one at the end.
- TroostOnline revision (Keira, 9 December 2026): Light a Star, the feature Keira designed with her colleague, is live on the TroostOnline website, even though the rest of the team's designs were a starting point. The case study says so, without a link. The sitemap and the screens overview were removed (focus on the feature), and so was the paragraph about the client asking for another concept; the role section still says she defended the concept.
- Work, About and Contact have a "Back to Home" link at the top left, under the header.
- Wording (Keira, 9 December 2026): call the UX partner "my teammate", not "my colleague", since both were students on a school project. Spanish: "mi compañera de equipo" on first mention, then "mi compañera".
- TroostOnline opening mockup sits on light blue (#cfdeec), chosen by Keira. It is outside the site palette and used for this mockup only. Removed the "involve children earlier" line from the reflection at her request (it came from projects-and-case-studies.md, but she does not want it).

## Stage 9: About page (9 December 2026)

- Layout: portrait left with a fine offset gold frame, introduction right, primary "Download CV" button. Then "Places that shaped me": a short line, the globe, and the list of four places.
- Introduction drafted from about-me.md, using the CV job titles (Visual Designer Intern at KLM Engineering & Maintenance; Social Media Content Creator at NHL Stenden). Draft for Keira to review, in English and Spanish.
- Globe (prototype for Keira's approval): drawn with d3-geo and the world-atlas 110m land outline, no 3D engine (about 15 KB of code plus 55 KB of map data, About page only). A still globe is drawn at build time, so it shows without JavaScript. It sways slowly around Europe, can be dragged, shows a note on hover or tap, and turns to a place when it is chosen in the list. No automatic motion when reduced motion is on (system setting or the site's toggle). The list beside it is always visible and is the keyboard and screen-reader route.
- New dependencies: d3-geo, topojson-client, world-atlas (plus their type definitions for development).
- About intro (Keira): dropped the line saying her earlier roles were not UX jobs (not relevant), and the junior-to-product-designer path (UX designers are often called product designers now). The last paragraph now says she wants to start her career in a collaborative team, learning from experienced designers.
- About portrait frame (Keira): the offset frame looked misaligned, so it is now centred around the photo with an even 12px gap.
- Globe zoom tried and undone (Keira): back to the whole globe. Amsterdam and Leeuwarden overlap there, which is fine because the list beside the globe names every city.
- Spanish (Keira): use Spanish from Spain (castellano de España). For experiences that still shape her, use the present perfect ("me ha enseñado"), as people in Spain would.

## Stage 10: Contact (9 December 2026)

- A Contact page was built, then removed at Keira's request: it had no content beyond what the footer already shows on every page. This overrides the dedicated Contact page in portfolio-structure.md and design-direction.md.
- "Contact" stays in the top menu and goes to the "Let's talk" section on Home (/#contact, /es/#contact) from every page (Keira). In the mobile menu it closes the menu first. /contact no longer exists.
- The Home contact section is designed with the Home page (stage 11); its button to /contact was removed.

## New look: direction B, "Dark and bold" (10 December 2026)

Keira found the Warm Editorial Luxury look elegant but not modern, and wanted to change the whole look while keeping the layout and content. She chose direction B from three options, with a cool mint accent instead of orange. **This replaces the visual direction in design-direction.md** (palette, typography, paper grain, chamfer, gold details, champagne shimmer); where they conflict, this section wins.

- Feel: bold and confident, with some playfulness. Reference for confidence and big type: dept.global (not to be copied).
- Type: Space Grotesk (variable) for everything. Headings weight 600 with tight tracking (-0.035em). No serif and no italic headlines.
- Colour: deep burgundy background #2a0c16, burgundy surface #3a1220, cream text #f6ece6, light headings #fff4ec, cool mint accent #a3f2e2 (labels, active states, primary button, focus, globe), soft rose #e9c3cf for captions and metadata. All text colours pass WCAG AAA on the background.
- Removed: the paper grain, the chamfered button corner (buttons are square), gold lines (fine lines now use the mint at low opacity).
- Tokens were renamed to describe their role (--color-bg, --color-surface, --color-text, --color-heading, --color-accent, --color-muted, --color-line, --font-display) so the code no longer refers to the old colour names.
- Still to revisit in the new look: the Home hero (undecided), the light-blue TroostOnline mockup background, and motion (the old "golden shimmer" idea no longer applies).

## Stage 11: Home page (10 December 2026)

- Hero (Keira's choice after several prototypes, inspired by DEPT's full-screen interactive hero): a dotted map of Europe and North Africa fills the first screen behind the headline "I'm Keira, a UX/UI designer interested in creating meaningful digital experiences." with the "Check out my work" button and the "Reduce motion" text toggle.
  - The journey draws itself in curved lines: Madrid, Leeuwarden, Copenhagen, Amsterdam, back to Leeuwarden, home to Madrid. A small light travels along each line, and each city pulses when the line arrives. It then pauses, fades and starts again.
  - The cursor works as a lens: nearby dots grow and brighten. Touch works on phones.
  - Map colour: rose (#ec9fb6 dots, #f6c4d2 lines), a third colour so mint stays reserved for buttons and primary actions. The map covers the real geography only (no invented land).
  - Tried and dropped: water ripples, mint field, liquid glow, sticky notes, Madrid skyline, a character, a waving hand and a "Hi!" bubble.
  - Desktop: headline vertically centred under the menu, map to the right with Madrid beside the button. Phones and upright tablets: the map fits itself into the space above the headline.
  - Reduced motion (system setting or the toggle): the finished journey is shown, still. Screen readers get a short text description of the journey. The animation pauses when the hero is off screen.
- The About globe stays (Keira: it explains the journey).
- Latest Work: Shark as one editorial feature (mockup-01 image, title, summary, "Read more").
- "Let's talk" (id="contact", where the Contact menu link lands): title, invitation, large email link and LinkedIn.
- The temporary draft stylesheet (wip.css) is gone now that every page is designed; its text-rhythm rules live in base.css and the placeholder styles in components.css.
- Buttons (Keira, 10 December 2026): rounded 16px corners (chosen over 12px) and bevelled, with a light top edge, a darker mint lip and a soft drop shadow. They sink by 1px when pressed. The square, chamfer-free buttons of the first dark version are replaced; project tiles stay sharp.
- "Reduce motion" toggle removed from the Home hero (Keira, 10 December 2026). The site still follows the visitor's system setting (prefers-reduced-motion): the hero then shows the finished journey, still, and transitions are switched off.
- Home headline (Keira, 10 December 2026): the last words rotate every 2.6 seconds on their own line, in rose: meaningful, user-centred, clear (ES: con sentido, centradas en las personas, claras). "Clear" comes from about-me.md ("clear, useful"). British spelling "user-centred", as elsewhere on the site. Screen readers hear one full sentence with all three words; with reduced motion the first word stays.
- Headline update (Keira, 10 December 2026): third word changed from "clear" to "engaging" (ES "atractivas"), which about-me.md uses. Rotating word lightened to #f5bccd.
- Headline order (Keira, 10 December 2026): user-centred, engaging, meaningful (ES: centradas en las personas, atractivas, con sentido). With reduced motion the first word, user-centred, stays.
- Headline wording (Keira, 10 December 2026): "I'm Keira, a UX/UI designer who creates…" (ES: "Soy Keira, diseñadora UX/UI que crea experiencias digitales…").
- Home Latest work (Keira, 10 December 2026): "Latest work" is now a large heading. The section is a full-width band in the surface colour with a thin rose top line, a soft rose dot field in the corner echoing the map, and a "Graduation project, 2026" tag. The description starts with "My graduation project." (ES: "Mi trabajo de fin de grado."). Read more is now an outlined button. The hero is slightly shorter so the band peeks into the first screen, and a small "Scroll" cue (ES "Desliza") with a dropping rose line links to the section; with reduced motion the line stays still.
- Latest work follow-up (Keira, 10 December 2026): removed the graduation tag, the arrow in Read more and the Scroll cue. The band now only peeks into the first screen as a thin line.
- Latest work band (Keira, 10 December 2026): the band no longer peeks into the first screen; the hero fills it again. The band is rose (#ec9fb6, the map colour) with dark burgundy text, and Read more is the mint primary button.
- Latest work, option A (Keira, 10 December 2026): chosen over a plum band with the rose dot map and a berry band. The section is dark again with a thin rose top line, the Shark image runs the full content width (21:9 on desktop, 4:3 on phones), and the project name is rose. Read more is now a secondary (outlined) button. A "View all work" secondary button (ES "Ver todo el trabajo") sits beside the heading on desktop and at the end of the section on phones.
- Latest work buttons (Keira, 10 December 2026): "View all my work" (ES "Ver todo mi trabajo") is a tertiary action, an underlined text link. Read more is an outlined button in mint.
- Hero to Latest work transition (Keira, 10 December 2026): the hero stays pinned under the header while Latest work slides up over it like a sheet, with a thin rose top line and a soft shadow. On short phones the hero scrolls until its bottom (the button) is visible, then pins. Only the hero and Latest work are stacked; Let's talk scrolls normally.
- Primary button (Keira, 10 December 2026): bevel removed. The primary button is now flat mint with 16px corners, with no darker edge, highlight or drop shadow.
- Home made longer (Keira, 10 December 2026): after a critique (keep separate pages; Home felt short), two sections were added between Latest work and Let's talk. "What I do" (ES "Lo que hago") has three skill groups drafted from the UX/UI skills in about-me.md (UX research, UX and interaction design, Methods and collaboration), each under a thin rose line, plus a tools line. "About me" is a teaser with the portrait, two sentences from the About intro and a tertiary "More about me" link. A More work tile for TroostOnline was offered but not chosen. Copy is a draft for Keira to review.
- What I do wording (Keira, 10 December 2026): the three skill groups now follow the wording of about-me.md closely, with no added phrases. Tools now include Adobe Creative Cloud and Claude Code (Keira).
- Rounded photos (Keira, 10 December 2026): every photo, mockup, video and image panel has 16px rounded corners, matching the buttons (token --radius-media). The About portrait frame follows the curve.
- Tools as pills (Keira, 10 December 2026, trying it out): the tools line is now a "Tools" title in rose with one outlined pill per tool. Adobe Creative Cloud is one pill, without the app names.
- Home spacing and About banner (Keira, 10 December 2026): the gaps between Latest work, What I do, About me and Let's talk are now all the same (one section space). The About teaser is a rounded banner in the surface colour with a soft rose dot field in the corner.
- Let's talk contact links (Keira, 10 December 2026): email and LinkedIn are now the same size, each with a filled rose square icon before it (envelope and the LinkedIn mark). The ↗ arrow after LinkedIn is removed.
- Contact links turn mint on hover (Keira, 10 December 2026).
- About band (Keira, 10 December 2026): the About teaser banner now runs the full width of the screen with straight edges (no rounded corners). The portrait inside keeps its rounded corners. Spacing above and below stays one section space.
- Hero map style (Keira, 10 December 2026): the dotted map felt AI-like. Eight styles were compared (outline, contours, engraved lines, silhouette, soft contours, inland contours, fine topographic, coast echo); Keira chose Outline. The hero now draws a thin rose coastline (world-atlas land-50m, generated by scripts/make-journey-map.mjs into src/data/journey-map.json), and the coastline glows brighter in a soft circle around the cursor. The route animation, city pulses, labels and reduced-motion behaviour are unchanged.
- Tools title (Keira, 10 December 2026): "Tools I work with" (ES "Herramientas con las que trabajo"), with the pills underneath.
- Latest work text (Keira, 10 December 2026): the Shark description and Read more now sit under the Shark title, in one column on the left.
- Latest work overlay (Keira, 10 December 2026): the Shark title, description and Read more now sit on top of the image, bottom left, over a dark burgundy overlay. The image is enlarged from the left so the phone moves right and stays clear of the text; on narrower screens the image is taller so the text fits. On phones the text sits under the image, because the image is too small to carry it.

## New look: cream, burgundy and rose (10 December 2026)

Keira felt the dark burgundy and mint look read like a tech company and had no wow factor. Her brief: warm and personal, playful, bold and fashion-like, huge expressive type and creative interactions, on a #F9F6EE background, with DEPT and 2894.studio as references. Three hero directions were mocked up; she chose B (work around the headline) and asked for it as a scrolling page, set in Helvetica / San Francisco Display.

- **Colours:** cream #F9F6EE background, blush #F4DDE3 for bands and the footer, burgundy #5B0F2A for headings, links and the primary button, ink #2A0C16 for body text. Light rose #EC9FB6 is for decoration and for text on dark images only (it is 1.9:1 on cream); the rotating headline word uses a deeper rose #C2557A (4:1). Mint is no longer used.
- **Type:** the system's San Francisco Display (Macs, iPhones) or Helvetica, so no font is downloaded. Space Grotesk is removed.
- **Menu:** the fixed menu at the top stays (Keira preferred it to a floating pill), with Work, About and case studies as separate pages in their existing layouts.
- **Home hero:** six work images (two per project) circle the headline slowly clockwise, one turn every two minutes, on a rounded-square path that keeps clear of the text; on phones they fade while passing beside the headline. Scrolling gathers them into a stack, the Shark image grows into the Latest work card, and the card's zoom, overlay and text then play in by themselves so visitors who stop scrolling still see them. "Check out my work" jumps to that point. With reduced motion, everything is shown still and stacked.
- **Placeholders:** until there is a third project, two images marked "Project three, placeholder image" hold its place in the circle (Keira asked to see three projects). They must be replaced or removed before launch.
- **Removed:** the coastline journey map, its data and generation script.
- **Other pages:** restyled through the tokens only; the project tile overlay keeps light text on its dark overlay.
- About teaser (Keira, 10 December 2026): no blush band; it sits on the cream page like the other sections. "More about me" is a burgundy button that gives a playful wiggle every four seconds to invite a click; it stops on hover and focus, and stays still with reduced motion.
- Hero and wiggle follow-up (Keira, 10 December 2026): the "More about me" wiggle is now left, right, left, right, then a pause. The circling images no longer pass under the headline or the button: an image heading for the text shrinks smoothly until it is clear, and where a screen has no room at all it fades out until it has passed. The headline is also sized by screen height, so short laptop screens keep room around it. Tested at 1920x1080, 1440x900, 1366x640, 1280x720, 1024x768 and 390x844 with zero overlap over a full turn.
- Accent and main button (Keira, 10 December 2026): main (primary) buttons are now cobalt blue #2B4BEE with cream text (5.8:1), chosen over marigold, olive, tomato and mint, and used on main buttons only (Check out my work, More about me, Download CV). Burgundy stays for headings, links and focus. "Check out my work" uses a new larger button size (60px tall).
- Button blue (Keira, 10 December 2026): cobalt replaced by petrol blue #1F5C78 (hover #174A61), chosen over Klein ultramarine, royal navy, periwinkle, denim and sky; cream text 6.8:1.
- Footer (Keira, 10 December 2026): burgundy #5B0F2A background with white text; secondary lines at 82% white; links turn rose on hover.
- Work page (Keira, 10 December 2026): the asymmetric two-column layout is replaced by one project per row: the image across the full content width (2:1 on desktop, 16:10 on tablets, 4:3 on phones), with the title, Read more, disciplines and summary underneath. The hover overlay with disciplines and dates stays.
- Work Read more (Keira, 10 December 2026): the small text links are now outlined burgundy buttons (no arrow), filling burgundy on hover, so they are easy to spot.
- Placeholders and publishing (Keira, 10 December 2026): the "Project three" cards on Home show only in the review preview. scripts/make-preview.py builds with PUBLIC_SHOW_PLACEHOLDERS=true; a normal public build leaves them out, so the circle has four real images. The "New project" tile on Work stays visible to the public on purpose.
- Case study intro and Shark film (Keira, 10 December 2026): the description now sits 16px under the title on both case studies (Role, Context, Timeline, Discipline unchanged). On Shark, the 56-second film comes first, right after the intro, followed by the rest in the same order.
- Case study format (Keira, 10 December 2026): titles now sit above their text in one column (no more title-left, text-right spread, which felt AI-like). Feature steps follow the same order: step label, title, text, then the screens across the full width (kept to a comfortable height). Quotes dissolve in from soft and blurred to sharp as they enter the screen. On Shark, 6/7 and 5/7 count up from 1/7 when they come into view. With reduced motion, quotes and numbers show still in their final state.
- Case study pacing and width (Keira, 10 December 2026): quotes now dissolve in over 2 seconds and the result numbers count up over 1.8 seconds, both starting a little later in the scroll. Titles, text, quotes and captions run the full width inside the page margins.
- End of case studies (Keira, 10 December 2026): the small "More projects" text link is now a large "Next project" card with the project cover, a dark overlay, its title and summary, and a petrol "View project →" button; the whole card is clickable and the image zooms slightly on hover. On phones the text sits under the image. "Back to Work" stays underneath.
- Shark colour palette (Keira, 10 December 2026): shown at most 520px tall (60% of the screen on short screens) so the whole palette is visible at once.
- WhatsApp (Keira, 10 December 2026): a WhatsApp link with a matching icon sits next to email and LinkedIn in Let's talk. The number is kept behind the button (a wa.me chat link in src/data/site.ts) and never shown as text on the page.
- About (Keira, 10 December 2026): "Places that shaped me" now has its title on top and the text under it, with the globe and the list of places below. The globe looks round and inflated: burgundy oceans lit from the top left, blush land, a soft gloss highlight, darker edges and a blurred shadow underneath. Dragging still turns it.
- Globe (Keira, 10 December 2026): the inflated 3D look was tried and undone; the globe is back to its previous flat style. The places layout (title on top, text under) stays.
- About intro (Keira, 10 December 2026): the "About" title now sits on top across the page; the portrait (max 300px wide) and the text sit side by side underneath. On phones the portrait is max 320px wide.
- Home section title (Keira, 10 December 2026): "Latest work" renamed to "Featured work" (ES "Proyecto destacado"), so it stays true when newer projects are added.
- Work tiles (Keira, 10 December 2026): Read more now sits under the description (title, labels, description, button).
- TroostOnline cover (Keira, 10 December 2026): the thumbnail is now the two-browser Light a Star mockup on light blue (light-a-star-mockup.webp), on Work and in the Next project card.
- Portrait (Keira, 14 December 2026): replaced with Keira's own selfie, cropped to 4:5 with her face centred; the TV in the background (top right) is softly blurred and darkened so it does not distract. Used on About and in the Home About me section. Alt text: "smiling, in a selfie at home".
- White background and rose buttons (Keira, 14 December 2026): the selfie portrait is undone and the studio portrait is back. The page background is now white #FFFFFF. Main buttons use the headline's rose instead of petrol blue; the rose was deepened slightly to #B84A70 (hover #9C3A5D) so white button text passes contrast (4.9:1), and the rotating headline word uses the same tone. Accessibility audit: no issues.
- Hero button (Keira, 14 December 2026): "Check out my work" now opens the Work page (ES /es/work) instead of scrolling to Featured work.
- Work page heading (Keira, 14 December 2026): "My work" (ES "Mi trabajo"). The menu item stays "Work".
- Shark film (Keira, 14 December 2026): the video now has a cover: a soft dark veil over the poster with a large rose play button and a "Play video 0:56" label (ES "Ver vídeo 0:56"); pressing it plays the film with the normal controls. Caption: "Shark in 56 seconds" (ES "Shark en 56 segundos"). Without JavaScript the browser controls show as before.
- Shark film, YouTube style (Keira, 14 December 2026): replaces the rose play cover. A 16:9 black player (max 960px wide), a dark rounded-rectangle play button that turns rose on hover, a "0:56" badge in the corner, and the title "Shark in 56 seconds" underneath.
- About portrait (Keira, 15 December 2026): the thin frame around the photo is removed; the photo keeps its rounded corners.
- Expert review pass (Keira gave permission to apply the feedback, 15 December 2026):
  - Case studies: paragraphs, step text and captions capped at a comfortable 72 characters per line; titles, images and quotes stay full width.
  - Motion: "More about me" waves three times when it first comes into view, then rests. The circling images move for a minute and then ease to a stop. Moving content no longer runs forever.
  - Home: the pinned hero is shorter (220svh instead of 260svh), so Featured work arrives sooner. The footer on Home leaves out the email and LinkedIn, which Let's talk shows right above.
  - Tool pills no longer change on hover, since they are not clickable.
  - Work hover overlay: shows the dates and "View project →" instead of repeating the discipline labels shown under the image.
  - Preview-only "Project three" cards: smaller text so it fits on phones.
  - Kept as decided by Keira: Back to Home links, the "coming soon" tile, the headline wording.
- Hosting (Keira, 15 December 2026): the site goes live on GitHub Pages at the free address defreitaskeira5.github.io/ux-portfolio, published as it is now. A small publisher in .github/workflows/deploy.yml rebuilds and publishes the site every time main changes. Links and files are prefixed with the /ux-portfolio folder only in that build, so moving to her own domain later is a small settings change.
- Contact (Keira, 15 December 2026): WhatsApp removed from Let's talk. Email and LinkedIn remain.
- Tab icon (Keira, 15 December 2026): a soft four-point sparkle in deep rose (#b84a70), option 13 of the favicon options. SVG for browsers, a 32px PNG fallback and a 180px home-screen icon on white.

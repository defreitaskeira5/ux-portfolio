# Web assets

Web-ready copies of Keira's source files, made in stage 4 (9 December 2026). The originals stay in her Portfolio folder and are never committed.

## How they were made

- Images were converted to WebP, resized to at most 2400px wide (posters larger, so text stays readable when zoomed), and stripped of metadata such as camera and location data.
- Astro creates smaller sizes of each image automatically when the site is built, so phones download small versions and large screens get sharp ones.
- The Shark film was converted from HEVC .mov (8 MB) to H.264 .mp4 at 1280px wide (1.5 MB), which plays in every browser. Audio is kept.
- PDFs were rendered to images. The user journey was cropped to its content.

Total: about 6.5 MB for everything, compared with about 330 MB of originals.

## Shark: `src/assets/projects/shark/`

| File | Source | Content |
|---|---|---|
| mockups/mockup-01.webp | Shark mockups/001.png | Hand holding phone, dark setting |
| mockups/mockup-02.webp | 002.png | Flat lay of card-creation screens on mint |
| mockups/mockup-03.webp | 003.png | Two phones, coping card and card list |
| mockups/mockup-04.webp | 004.png | Fanned screens with home-screen widget |
| mockups/mockup-05.webp | 005.png | Four screens side by side |
| mockups/mockup-06.webp | 006.png | Card list on water background |
| mockups/mockup-07.webp | 007.png | Onboarding "Keep moving forward" on water |
| final/figma-overview.webp | Final version 13.43.07 | Whole Figma board (small, overview only) |
| final/onboarding.webp | 13.43.22 | Three onboarding screens |
| final/home-and-card-creation.webp | 13.43.43 | Empty home, open card, card-creation steps |
| final/coping-card-prompts.webp | 13.43.58 | If-then prompt screens and confirmation |
| final/reflection.webp | 13.44.16 | Post-event reflection screen |
| final/home-screen-widget.webp | 13.44.29 | Coping card as a home-screen widget |
| wireframes-1/wireframe-01…07.webp | Wireframes Iteration 1 | First iteration wireframes |
| wireframes-2/wireframe-01…11.webp | Wireframes Iteration 2 | Second iteration wireframes |
| mvp/mvp-01…05.webp | MVP | MVP screens |
| research/user-journey.webp | user journey .pdf | Alicia persona and four-phase journey |
| research/design-rationale-poster.webp | Keira_design rationale.pdf | A0 design rationale poster |
| research/color-palette.webp | color palette.pdf | Shark colour palette |

Film: `public/media/shark/shark-film.mp4` (56 seconds, product walkthrough) with poster frame `shark-film-poster.webp`.

The "Try Shark yourself" QR code was removed from the web version of the design rationale poster (Keira, 9 December 2026), because the portfolio does not link to prototypes.

## TroostOnline: `src/assets/projects/troostonline/`

| File | Source | Content |
|---|---|---|
| design/light-a-star-01.webp | Light a star design 13.50.57 | Light a Star: write a message |
| design/light-a-star-02.webp | 13.51.05 | Light a Star: star lit, coordinates |
| design/light-a-star-03.webp | 13.51.15 | Light a Star: read other stars |
| design/light-a-star-03-cover.webp | crop of light-a-star-03 | Work tile cover (site footer cropped off) |
| wireframes/wireframe-01…04.webp | Light a Star wireframes | Low-fidelity Light a Star wireframes |

Not imported: the "TroostOnline irl" screenshots of the live site, which was designed by someone else (docs/decisions.md).

## About: `src/assets/about/`

| File | Source |
|---|---|
| portrait.webp | shared/Foto personal.JPG (1600px wide) |

CV: `public/cv/keira-de-freitas-cv.pdf` (December 2026 version).

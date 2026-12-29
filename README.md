# Marwan Mostafa portfolio

React rebuild of the portfolio, using Vite and Tailwind CSS v4.

## Run it

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Structure

```
src/
  main.jsx              entry point and font imports
  App.jsx               page layout
  sections/             Hero, Work, About, Certificates, Contact
  components/layout/    Header, MobileMenu, ThemeSwitch, Footer, ProfileLinks, HeroPortrait, Welcome
  components/cards/     ProjectCard, ProjectTile, FeaturedCertificate, CourseItem
  components/forms/     ContactForm
  components/search/    SearchDialog
  components/ui/        Button, TextLink, Screenshot, SectionHeading, Field, Icon, icons, brandIcons
  i18n/                 English and Arabic wording
  data/                 all portfolio content: edit text and links here
  assets/               project and certificate images, portrait
  hooks/                useTheme, useActiveSection, usePointerTilt, useSeen
  styles/index.css         design tokens (`@theme`) and base styles
  styles/interactions.css  hover, touch and keyboard-focus effects
  styles/portrait.css      the portrait effect and welcome message in the hero
  styles/certificates.css  how the certificates arrive and react
```

## Projects

`src/data/projects.js` lists every project in page order. The first three are shown in full and need a `description` and a `stack`; the others appear as pictures after "Show more projects". Change `FEATURED_COUNT` to show more or fewer in full. Pictures are 16:10 WebP files, 1200 px wide for a project shown in full and 800 px for the others.

## Hover effects

Add the class `engage` to a link, a button or a card, then one of `sweep`, `draw`, `bar` or `select` to the part that reacts. They respond to the mouse, to a finger press and to keyboard focus alike, follow the reading direction, and stop moving for visitors who ask for reduced motion. For other styles, use the `engaged:` variant in place of `hover:`.

## Contact form

Set `formspreeId` in `src/data/profile.js` to send messages through [Formspree](https://formspree.io). Without it, the form opens the visitor's email app.

## Languages and theme

Interface wording is in `src/i18n/strings.js`; content in `src/data` uses `{ en, ar }` where the two differ. Dark colours are set under `[data-theme='dark']` in `src/styles/index.css`. The headings use Alexandria and the text IBM Plex Sans, both with Arabic letters. Search opens with Ctrl/Cmd+K.

## Publishing

The site is published at https://marwan-mostafa.github.io/MyPortfolio/ by `.github/workflows/deploy.yml` on every push to `main`.

In the repository, **Settings > Pages > Build and deployment > Source** must be **GitHub Actions**. With "Deploy from a branch", GitHub serves the source files and the page is blank.

If the address changes, update `base` and `SITE_URL` in `vite.config.js`. `SITE_URL` sets the canonical link and the preview image (`public/social-preview.jpg`).

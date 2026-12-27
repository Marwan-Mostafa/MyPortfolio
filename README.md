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
  components/layout/    Header, MobileMenu, Footer
  components/cards/     ProjectCard, CertificateCard, FeaturedCertificate
  components/forms/     ContactForm
  components/ui/        Button, Chip, Card, Slides, SectionHeading, Field, Pagination
  data/                 all portfolio content: edit text and links here
  assets/               certificate images and portrait
  hooks/                usePagination, useMediaQuery
  styles/index.css      design tokens (@theme) and base styles
```

## Contact form

Set `formspreeId` in `src/data/profile.js` to send messages through [Formspree](https://formspree.io). Without it, the form opens the visitor's email app.

## Link preview

Set `SITE_URL` in `vite.config.js` once the site has an address. That adds the canonical link and the preview image (`public/social-preview.jpg`).

## Progress

- [x] 1. Setup, fonts, design tokens
- [x] 2. UI components
- [x] 3. Data files
- [x] 4. Header, hero, projects
- [x] 5. About, certificates, contact, footer
- [ ] 6. Dark theme and Arabic
- [ ] 7. Features from the current site
- [ ] 8. Testing and launch

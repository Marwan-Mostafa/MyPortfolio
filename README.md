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
  App.jsx               root component
  styles/index.css      design tokens (@theme) and base styles
  components/ui/        Button, Chip, Card, SectionHeading, Field, Pagination
  hooks/usePagination.js  splits a list into pages
  pages/                temporary pages that show the tokens and components
```

## Progress

- [x] 1. Setup, fonts, design tokens
- [x] 2. UI components
- [ ] 3. Data files
- [ ] 4. Header, hero, projects
- [ ] 5. About, certificates, contact, footer
- [ ] 6. Dark theme and Arabic
- [ ] 7. Features from the current site
- [ ] 8. Testing and launch

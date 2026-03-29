# Ariella Kristal - Personal Academic Website

## Stack
- React 19 + TypeScript
- Vite for bundling
- Bun as package manager and runtime
- react-router-dom for client-side routing
- Deployed on Vercel (static SPA)

## Commands
- `bun run dev` — start dev server
- `bun run build` — production build (outputs to dist/)
- `bun run preview` — preview production build

## Structure
- `src/pages/` — route-level page components (About, CV, Speaking, Research)
- `src/components/` — shared components (Layout with nav/footer)
- `src/index.css` — global styles (dark theme, glass-morphism cards)
- `index.html` — entry HTML
- `vercel.json` — SPA rewrites for Vercel

## Design
- Dark navy aesthetic inspired by tailoredexperiments.com
- Fonts: Playfair Display (headings), Inter (body)
- Glass-morphism cards with subtle glow accents
- Color accent: soft indigo (#7c8cf5)

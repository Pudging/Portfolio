# Kevin Gao — Personal portfolio

A React portfolio featuring lightweight, browser-native 3D exhibits, interactive project explanations, and verified personal links. Built with Vite and served by nginx on Fly.io.

## Development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The production output is `build/`. `src/App.jsx` owns page content and interactions; `src/index.css` contains the responsive design. `src/probability.js` implements the hypergeometric opening-hand calculation, with independent combination-count tests in `tests/`.

## Visuals and accessibility

- CSS 3D card exhibit with keyboard-accessible selection and rotation controls.
- Opening-hand probability calculator (40-card deck, 5-card hand).
- Illustrative order-book snapshots, routing diagram, and interactive swerve steering.
- Native disclosure elements, skip link, labeled controls, mobile menu, reduced-motion support.
- Google Fonts supplies Barlow Condensed and Manrope, with local fallback fonts.
- Contact links open the visitor's email client; no message is claimed sent by the website.

## Content provenance

Existing project and education descriptions were adapted from the original portfolio. On September 21, 2026, Kevin supplied the Yu-Gi-Oh results: 9th / 3,000 at YCS Richmond and 16th at WCQ 2026, plus the 22nd- and 33rd-place WCQ finishers using his tools. These are owner-provided results, not independently verified tournament records. Graphics are original conceptual illustrations, not product screenshots or live market/robot data.

## Deployment

See [FLY_DEPLOYMENT.md](FLY_DEPLOYMENT.md). The existing app is `kevinketonggao`; do not run `fly launch` to create another app.

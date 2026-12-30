# Architecture

This is a frontend-only Next.js site. There is no API and no database. The page is built once as static HTML, and the animations start in the browser.

## Folders

```
src/
├── app/                  Page, layout, metadata, sitemap, robots, icon, share image
├── components/           React components used by both designs
├── config/
│   ├── design.js         Which design is live
│   ├── site.js           Name, links, navigation, SEO
│   └── content/          Text and colours of each design
├── designs/
│   ├── dark-particles/
│   └── pink-balloons/
└── lib/                  Helpers used by both designs
```

Each design has the same shape:

| Path | Purpose |
| --- | --- |
| `index.jsx` | Puts the sections together |
| `sections/` | One file per page section |
| `components/` | Small pieces used by the sections |
| `styles/` | CSS, split by section |
| `fonts/` | Font files and their setup |
| `motion/engine.js` | Scroll and text animation (GSAP, Lenis) |
| `motion/scene.js` | 3D scene and particles (Three.js) |
| `motion/server.js` | Server rack and tool logos in the hero |
| `motion/satellite.js` | Space junk that builds into a satellite |
| `motion/backdrop.js` | Hero stars and wavy dots |
| `motion/header.js` | Navbar and mobile menu |

## How a page loads

1. Next.js sends finished HTML with all the text, so search engines can read it.
2. `Motion.jsx` starts `engine.js` in the browser.
3. `engine.js` loads `scene.js` separately, so Three.js does not delay the text.
4. If WebGL is not available, the page gets the `nogl` class and works without 3D.

`src/lib/stage.js` holds what both designs share: smooth scroll, section links, and one `dispose()` that stops everything when the page unmounts.

## Good to know

- `src/config/design.js` exports one design, so visitors download only that one.
- `fontClassName` is a function because the icon and share-image routes import the design without fonts.
- Import order of the CSS files in `index.jsx` matters. Keep `base.css` first.
- Visitors who prefer reduced motion get a still version of the page.

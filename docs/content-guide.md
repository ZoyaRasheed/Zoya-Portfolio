# Changing the content

All text, links and colours are in `src/config/`.

## Switch the design

In `src/config/design.js`, use one of these paths:

- `@/designs/dark-particles`
- `@/designs/pink-balloons`

## Name, links and SEO

Edit `src/config/site.js`. The navigation and contact links there are used by both designs.

## Text, projects and jobs

Edit the file of the live design in `src/config/content/`.

### Projects

Tiffin, Echo, Halves and Slotly are samples. Replace them in `work.projects`.

| Design | Field | Allowed values |
| --- | --- | --- |
| dark-particles | `preview.type` | `list`, `voice`, `bill`, `calendar` |
| pink-balloons | `art` | `bowl`, `wave`, `coin`, `calendar` |

### Tech

The dark design needs exactly three groups in `tech.groups`, because each one has its own particle shape. In the pink design, `tech.balls` is the list of falling balls.

## Colours

`colors` styles the page and the 3D scene. `brand` styles the browser bar, icon and share image. `src/app/favicon.ico` is a fixed file and does not follow `brand`.

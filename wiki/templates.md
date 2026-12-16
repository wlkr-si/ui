# Templates

On 2026-12-03 Shane decided wlkr/ui gets page templates: whole pages assembled from library components, shown live on ui.wlkr.si and installed into a project with one command. The first is a dashboard.

## Settled decisions (2026-12-03)

1. **Structure, not pixels.** The dashboard follows the shape and structure of docs/templates/dashboard-sketch.html. Colours, sizes and type come from the design system, in light and dark.
2. **Compositions only.** A template holds layout and sample data. It never carries its own colours, sizes or timings. Anything it needs that the library lacks becomes a real component first.
3. **Everything on the system.** Every component built or touched for this is `system: true` and follows docs/design-system.md.
4. **Charts come from Bach Bench.** Port from `wlkr-si/bach-bench-site` (`src/lib/charts.mjs`, `src/styles/charts.css`; local clone at ~/dev/wlkr-si/bach-bench-site) and build on it. #64 keeps the rest of the chart kit.
5. **Shareable means public install.** One shadcn command from ui.wlkr.si. Selling or private templates are out of scope.
6. **The sketch's drafting aids stay out.** No annotation mode, no numbered component reference sheet.
7. **Sample data is static.** No backend, no fetches.
8. **Registry shape.** A template is a `registry:block` item named after the template (`dashboard`), installing a page plus its parts and depending on the components it uses.

## The sketch, part by part

| Sketch part | Component |
| --- | --- |
| 01 header, 02 home link, 05 utility toolbar, 06 account button, 10 main, 15 side panel, 18 status bar, 19 footer links | App frame |
| 07 navigation rail, 08 sidebar navigation | App frame |
| 03 global search | Command menu (moved onto the system) |
| 04 keyboard shortcut | Shortcut (moved onto the system) |
| 09 tabs (closable open views) | Tabs (#86), `views` variant with a New tab menu in its `end` slot |
| page heading, blocks and the chart pair | Page layout |
| 11 KPI cards | Stat with a trend and a Sparkline |
| 12 time-series chart | Line chart, from Bach Bench |
| 13 ranked bar chart | Ranked bars, from Bach Bench |
| 14 activity feed | Feed, with Avatar (#86) |
| 16 progress bar, checklist | Progress, Checklist |
| 17 action card (assistant suggestions) | Card with a suggestion list |
| badges, unread dots | Badge (#86), Status dot |
| rail tooltips, account popover, phone drawer | Tooltip, Popover, Sheet (#85) |

## Built (2026-12-03, #106)

- The side panel is 288px, not 256px: real checklist labels wrapped at 256. Sample copy is replaceable, so the layout gives way, not the words.
- "Component reference" in the sketch's footer is a drafting aid, so that footer link points to the component library instead.
- The templates index shows each template as a live, scaled-down page, so thumbnails never go stale.

- 2026-12-15: Templates became Blocks (#117, wlkr-si/ui@abb2098). The page is `/blocks`, `/templates` addresses redirect, and registry names and the `registry/templates` folder stay. The rules on this page bind every block. See [site-shape.md](site-shape.md).

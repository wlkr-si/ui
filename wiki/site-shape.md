# Site shape

On 2026-12-15 Shane decided the site (ui.wlkr.si) takes the page structure of ui.shadcn.com, filled with wlkr/ui components and the WLKR look. Tracking issue: #115. Branch: `site/shadcn-shape`, cut from `main` at wlkr-si/ui@2368e07.

## Settled decisions (2026-12-15)

1. **Copy shadcn's structure.** Same header, same three page skeletons, same pages. When a layout choice is open, do what shadcn does. Structure, placement and behaviour are copied; text, colours and assets never are.
2. **Header.** Home, Docs, Components, Blocks, Charts, Typeset, Create, in that order, then search, GitHub star, theme toggle and a New button that opens Create. No Directory.
3. **Docs.** One sidebar with three groups. Sections: Introduction (`/docs`, new), Installation (`/installation`), Design system (`/system`), Changelog (`/docs/changelog`, new), For agents (`/docs/agents`, new). Tools: Pixels, Contrast, Animation, at their current addresses. Components: the full list, keeping its category groups and filter. Docs pages carry a Copy Page button and previous and next arrows.
4. **Blocks replaces Templates.** `/blocks` is the page; `/templates` addresses redirect. The dashboard is the first block. Smaller shadcn-style blocks join it, starting with login, signup and a sidebar shell. Registry item names do not change. The rules in [templates.md](templates.md) (compositions only, everything on the system, static sample data) bind every block.
5. **Charts leave Components.** Eleven parts move to `/charts`: bar-chart, line-chart, donut-chart, stacked-bar, sparkline, gauge, ring-meter, heat-grid, ranked-bars, chart-card, chart-legend. One tab per chart type, plus one tab for the two supporting parts. Each tab shows examples with View Code, then props and accessibility notes. `/components/<slug>` for these redirects. Install names do not change. They leave the Components sidebar, grid and count and stay in search. Area and Radar charts belong to #64.
6. **Typeset.** shadcn's full rail: Measure, Heading, Body, Mono, Size, Leading, Flow, Shuffle, Get Code. Get Code gives CSS that applies the settings to a project that installed the `typography` item.
7. **Fonts.** Typeset and Create share one list. Sans: Geist (default), Inter, IBM Plex Sans. Serif: Source Serif 4, Newsreader. Mono: the system stack (default), Geist Mono, JetBrains Mono, IBM Plex Mono. All open-licence and hosted on the site; a family loads only when chosen. Shane may veto families in review.
8. **Create: your palette, our rules.** This replaces the earlier "no theming". Knobs change the palette layer only: Accent (any colour; the shades are generated and a colour that fails contrast is refused), Gray (curated: neutral, warm, cool), Chart colours (curated sets), Radius (sharp, default, round; the whole scale moves together), Heading font, Body font. Plus Shuffle and Get Code. No Style, Icon library or Menu knobs: those change rules. The default stays the WLKR green look.
9. **Create is honest.** Its canvas shows only `system: true` components. A component that is not `system: true` says on its own page that it does not follow the palette yet. Moving the rest is the StyleX migration's job, not this plan's.
10. **Get Code is static.** The site is a static export, so there are no preset codes. Get Code gives a theme block of `--wlkr-*` overrides to paste after installing the `theme` item, and the page address carries the settings so a look can be bookmarked or shared.
11. **No address goes dead.** Existing addresses stay. Moved ones redirect.
12. **Separate from StyleX.** Page layouts are site CSS on `--wlkr-*` tokens; everything inside a page is a registry component. The work does not wait on the StyleX migration (`stylex/foundation`).

## Build order

Header and Docs, the showcase skeleton with Blocks, and the workbench skeleton with Typeset can be built side by side. Charts and the three small blocks need the showcase skeleton. Create needs both skeletons. The blocked-by links on GitHub are the record.

## Sources

- [docs/site-shape/review-2026-12-15.md](../docs/site-shape/review-2026-12-15.md): what the site has today, with file paths, gaps and traps.
- [docs/site-shape/shadcn-reference-2026-12-15.md](../docs/site-shape/shadcn-reference-2026-12-15.md): the structure of each shadcn page being copied.

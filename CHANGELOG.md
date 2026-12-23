# Changelog

## 0.45.1 — 2026-12-23

- Cut glass no longer lets stray light run off towards the top right. Some shapes showed it as a bright beam.
- It is about four times faster on slower graphics, so even the full name on a retina screen stays at 60 frames a second on a 2018 Intel chip.

## 0.44.0 — 2026-12-23

- Cut glass is new. It cuts any SVG shape from crystal and traces real light through it, in light and dark, with the WLKR.SI name and symbol included. The light follows the mouse, sharpens when it stops, then rests.
- Without React, `cut-glass.js` gives you the same glass as a plain `<wlkr-glass>` element.
- `pnpm glass` draws the same glass as a 16-bit picture at any size, for wallpapers and artwork.
- The home page uses it for the sliver above the comparison.
||||||| 153d301

- A Bar Chart bar can say who it belongs to. Give a datum `series`, the same object a Chart Legend takes, and the bar gets its colour and mark, its name in the readout and the table, and comes forward when the legend entry is hovered, focused or tapped.
- Bars can be links (`href`) or report a pick (`onPick`), by mouse, touch and keyboard.
- Bar Chart takes `showValues` to write each value over its upright bar. When they would collide it writes none.
- `orientation="auto"` now slants the names of an upright chart before it turns sideways, so many bars stay upright on a wide screen. Charts whose names fit level look as before, and so does `vertical`.
- A missing value (`null` or not a finite number) draws a dash and reads "No value" instead of 0. `value` and `values` now accept `null`.
- A sideways Bar Chart narrower than 480px now puts names beside their bars, one line a row, while the longest name leaves the bars 40px. In 0.43.0 they always sat above.
- A bar can be pinned with `selected`, cleared through `onDismiss` and followed with `onActiveChange`. `readout` draws your own readout, which can hold a link while its bar is pinned.
- Chart Legend takes your own colours and marks, and filters: pass `selected` and `onSelectedChange` and each entry is a toggle.
- Line Chart series keep the eight numbered colours.

## 0.43.1 — 2026-12-23

- Closable Tabs now work properly with screen readers. The tab list holds only tabs, and each close button sits beside its tab with its own name, such as "Close Activity". Closable tabs announce that Delete closes them. Props, keys and the look stay the same.
- A long tab in a narrow strip shortens its name, so its close button stays in view.

## 0.43.0 — 2026-12-23

- Bar Chart can turn sideways. `orientation="horizontal"` gives each label its own row, with the full name and the exact value, and the chart grows as tall as its rows. `orientation="auto"` stays upright while every label fits and turns when one would be skipped. The default is still upright.
- Bar Chart takes `max` to fix the scale, such as 0 to 100.
- A long name no longer makes the page scroll sideways on a phone.

## 0.42.1 — 2026-12-23

- The WLKR.SI design system is called Prism and lives at [board.wlkr.si](https://board.wlkr.si). wlkr/ui is the framework under it, so the Design system page is now Foundations, at the same address.

No component changed.

## 0.42.0 — 2026-12-23

- Site footer always sits below the first screen, so nobody lands on it. `<wlkr-footer>` does it by itself; in React, give what comes before it `min-height: 100svh`.
- Every page of this site has it now, docs, Create and Typeset included.

## 0.41.2 — 2026-12-23

- Site footer no longer adds 2px of scroll at the end of a page on phones.

## 0.41.1 — 2026-12-23

- Site footer reads `--wlkr-footer-above` and `--wlkr-footer-below`, so a one-screen page can bring it closer.

## 0.41.0 — 2026-12-23

- Site footer is now the one footer for every WLKR.SI project: the wordmark, then ©2026 WLKR.SI · GitHub · X. Pass `github` to point at a project's own repository. The `links` prop is gone, and so are the links inside `<wlkr-footer>`.
- `site-footer.js` works under a strict content security policy. Save a copy with your site instead of loading ours.
- The "Part of WLKR.SI" badge is retired. Share cards carry the name alone.

## 0.40.0 — 2026-12-23

- The home page opens on a comparison. A sliver of cut glass throws a beam down the wall of components, with an ordinary interface on one side and wlkr/ui on the other. Scroll a little and the beam clears the ordinary side away. Drag the glass, or use the arrow keys on it, to compare again.
- The headline is larger. The old announcement link is gone.

No component changed.

## 0.39.0 — 2026-12-22

- WLKR loader is new. The four slivers of the WLKR.SI symbol catch the light one after another, in plain CSS. It keeps `size`, `duration`, `label`, `decorative` and `paused`; the liquid-motion props are gone with the old logo.
- The Animation room is gone. Its address goes to the loader.

Copies of the old loader already in a project keep working. Adding `@wlkr/wlkr-loader` again replaces them; remove the leftover props and `lib/open-lens-motion.ts`.

## 0.38.3 — 2026-12-22

- The browser icons, share cards and "Part of WLKR.SI" badge use the new cut glass logo. The loader still turns the old mark.

## 0.38.2 — 2026-12-22

- Site footer carries the new WLKR.SI name, cut from slivers of glass. With a mouse over it the full stop turns and goes green. `site-footer.js` has it too.

## 0.38.1 — 2026-12-22

- Site footer is much smaller. The wordmark is 96px wide instead of 248px, with less space around it.

## 0.38.0 — 2026-12-22

- New: Site footer. It ends a WLKR.SI page with the new wordmark, the year and a few links. The wordmark reveals once as it scrolls into view. Sites without React get the same footer from `site-footer.js` as `<wlkr-footer>`.
- This site uses it.

## 0.37.0 — 2026-12-21

- New: Level range. It picks a range of named steps, such as medium to high, with a bar per step and the chosen names above. It suits dense settings lists, where the ranges compare down the column. Mouse, touch and keyboard all work, and a swipe that starts on it still scrolls the page.

## 0.36.0 — 2026-12-21

Fields and small controls work properly under a thumb, search finds what you typed, and Picker can search.

- Picker takes `search`: a field on top of its grouped list, for lists too long to read. It also takes `trigger`, so any button can open the list. Without them nothing changes.
- Picker, Combobox and Command menu share one matcher. Every word you type must appear, in any order, in the label, keywords or group. Label matches come first, then matches at the start of a word. On a list of 138 AI models "sol" used to bring up 31 commands, 24 of them wrong; it now brings up the 7 right ones. Command menu still finds "Deploy" from "dpl" when nothing else matches.
- iPhones no longer zoom the page when you tap Textarea, Number input, Combobox, Tag input or Filter list. Text in every field is 16px on touch screens, from new `control-field-text-*` tokens, and `pnpm lint` fails on a field without them. Sizes with a mouse are unchanged, except Filter list, which is now 14px in a narrow window too.
- Icon-only controls take taps from a wider area on touch screens and look the same. This covers Icon button, Button's icon sizes, Number input's steps and the buttons inside Input, Password input and Combobox.
- Combobox lost the outline that 0.31.0 took off every other field. It now matches Input with an icon.
- The installation page covers using the components in a Vite app without Tailwind. It also says the project's CSS file cannot be empty, because the shadcn CLI crashes on one.

To get the new sizes in a project that already has the theme, add it again: `pnpm dlx shadcn@latest add https://ui.wlkr.si/r/theme.json`.

## 0.35.1 — 2026-12-18

Share cards are redrawn for X, where most links to the site get shared. Nothing that installs changed.

- The home card leads with the headline, "Interfaces, reduced.", next to a bar chart drawn in the components' own look. Component cards show the name large, the first sentence of its description and its install command. Pixels and Contrast show the tool at work.
- Everything that matters sits clear of what X adds: X crops a large card to 2:1, rounds its corners and lays the post title over the bottom left, which on a phone covers about a fifth of the card's height. The old green rule along the top edge was cropped away.
- Text is sized for a phone, where X shows a 1200px card about 320pt wide: no line on a card is under 28px, and descriptions are 40px.
- The cards are set in Geist at its real weights (400, 500 and 600, from static files in `lib/og-fonts`); before, every weight drew as Regular.
- Every share image address ends in `?v=<version>`, for `twitter:image` as well as `og:image`, so X and other sites fetch the new card after each release instead of keeping the one they cached.
- The X title on docs pages is now the page's own title, not "wlkr/ui".

## 0.35.0 — 2026-12-16

Space now follows ui.shadcn.com the way text sizes did in 0.34.0: how far text sits from the screen edges, where the columns are, and the gaps between things. Both sites were measured at 375, 768, 1024, 1440 and 1920 wide.

On the site:

- Text sits further from the screen edges. On phones the page gutter is 24px (it was 16px), and 32px on Home, Blocks and Charts. From 1024px the header's first word sits 34px in (it was 25px) and showcase content 52 to 68px in (it was 24px). On very wide screens the page stops at 1536px and stays centred, as shadcn's does; the home page used to run edge to edge.
- The header is 64px tall from 1024px, and its links fold into Menu below 1024px (both used to change at 1100px). The footer is one quiet band, 56px tall and 96px from 1280px.
- Docs pages: the title sits 112px from the top from 1024px, the intro 8px under it and the first block 24px under that. Sections, headings, paragraphs, lists, code blocks and tables use shadcn's reading rhythm. The sidebar gives way to Menu below 1024px.
- Blocks and Charts: the tab row, the block viewer's toolbar and the gaps between blocks and chart cards follow shadcn's.
- Typeset and Create: the control rail has a 12px inset and 16px between fields, the code panel a 24px inset, and the article more room above and below.
- Pixels, Contrast and Animation use token spacing throughout and the same gaps as a docs page.
- Fixed: /system no longer scrolls sideways on a phone.

Changes that reach installed components:

- The app frame's gutter (`layout-gutter`) is 24px, and 16px on narrow frames (`layout-gutter-sm`): the sides tighten below 1024px and the gaps between blocks below 768px, as in shadcn's dashboard. App shell, Page layout and Side panel follow it.
- Sidebar: 8px padding, 8px inside rows so text sits 16px from the edge, 32px group labels, 4px between rows and 16px between groups.
- Table: 8px cell padding and 40px header cells; the caption sits 16px below.
- Dialog: 16px from the panel edge to its content (was 20px). Sheet: 32px between header, body and footer, and equal padding on both sides.
- Card: 16px between blocks by default (was 12px). Field: 8px from label to control and from control to message (was 6px). Stats: 16px between tinted tiles.
- Tooltip, Hint and the Footer controls tooltip: 6px by 12px padding. Toaster: 16px padding and 14px between toasts, as Sonner. Alert, Empty state, Accordion, Tabs, Crumbs, Pop menu, Text link, Picker, Dropzone, Pixel calendar, Compare and the chart tooltips each moved a few pixels to shadcn's values.
- The typography item's `wlkr-prose` uses shadcn's rhythm: one flow between blocks, 1.4 flows above a section heading, 1em under any heading, and its list, table and code block spacing.
- The login and signup blocks use 24px page padding and 24px between groups and fields.

The control scale (heights and padding of buttons, inputs and selects) did not change: it already equalled shadcn's.

Also: `pnpm release:check` now builds from nothing. The first 0.34.0 deploy was built in a checkout with earlier builds and a running dev server, and shipped a stale site stylesheet (the docs pages kept their old text sizes) although every checked file matched; it was redeployed from a clean checkout the same day.

## 0.34.0 — 2026-12-16

Text is now the size it is on ui.shadcn.com. Every page of the site and every component was measured against its counterpart there, at desktop and phone widths, and set to the same size. Weights, letter spacing, colours and fonts are unchanged.

Changes that reach installed components:

- The type scale. `text-2xs` is 12px, the same as `text-xs`: nothing is set smaller than 12px, and the token stays only so older code still resolves. `text-xl` is 18px (was 20) and `text-3xl` is 30px (was 32). `text-sm` (13px) is now for compact pieces only: small controls and dense link lists. The control scale did not change.
- Titles are 16px and descriptions 14px in Card, Sheet, Spotlight card, Sidebar and App header. Dialog titles are 18px. Empty state titles are 18px (16px small) with 14px descriptions.
- Descriptions, helper text, list rows and values that were 13px or 12px are 14px: Accordion, Alert, Field hints and errors, Password input rules, Stat notes, Crumbs, Pager, Steps, File tree, Feed, Dropzone, Secret field, Table captions, Ranked bars, the Donut chart and Stacked bar legends, Scrub input labels and Pixel calendar.
- Text that was 11px or smaller is 12px: Badge, Hint, Tag input, chart axis ticks and tooltips, Heat grid, Gauge, Ring meter, Timeline times, Dock, Compare, Terminal headers and the tooltip in Footer controls.
- Copy command sets its command at 14px in both sizes. Toaster follows Sonner: 13px text and a 12px action.
- Segmented has a new `size="xs"`: 24px high with 12px text.
- The typography item reads at shadcn's defaults: `wlkr-reading` is 15px with a 1.75 line height and grows by 1.125 below 768px; prose headings are 1.75em, 1.25em and 1.125em; tables are full size; `wlkr-intro-copy` is 18px (16px on small screens).
- The login and signup blocks set the product name at 16px and their links at 14px.

On the site:

- The header and footer are 14px. Docs pages read at 15px with a 1.75 line height, with 30px titles, 18.75px section headings, 14px code blocks and 15px tables, and step up on phones the way shadcn's do.
- The home, Blocks and Charts titles are 48px on wide screens and 30px on phones, with an 18px intro. The home title was 64px.
- Typeset starts at 15px, and Get Code prints the same.
- Pixels, Contrast and Animation use the same sizes as the docs pages for the same roles.

## 0.33.0 — 2026-12-16

Every component is now written with [StyleX](https://stylexjs.com). Its styles compile to plain atomic CSS when the app builds, so nothing styles anything in the browser, and the compiler and lints keep components on the system: each element is styled only through its own props, values come from typed tokens, and no component can reach into another. Each of the 129 components was checked against the live site, element by element in dark and light, and looks and behaves the same: the 127 from 0.31.0, then Picker and Password input and the components 0.32.0 changed.

Breaking changes for installed components:

- Apps need the StyleX compiler once: a Babel config and the StyleX PostCSS plugin for Next.js, or `@stylexjs/unplugin` for Astro and Vite. The exact files are on /installation. Components install the new `stylex` item (the tokens as typed StyleX constants, and the layout styles type) along with the theme.
- No component accepts `style`. Place a component with `xstyle`: margins, width, flex and grid placement. `className` still passes through, after the component's own classes, which win any conflict, so it can no longer restyle a component.
- Components no longer carry `wlkr-*` class names, so CSS written against them no longer applies. Use the props below or `xstyle` instead.
- Lab components read the WLKR tokens instead of shadcn's names with fallbacks, so they need the theme like every other component.
- New props replace CSS that reached into components: Button `align`, `wrap`, `quiet` and `attach`, Tabs `flush`, Status dot `truncate`, Data list `ledger`, Sidebar `bare`, Side panel `placement`, Avatar `tone`, Pixel avatar `ring`, App shell `height`, Donut chart `thickness` and `activeThickness`, Chip `swatch` (which now takes a colour), Alert `surface`, File tree `selection`, Copy command `size`, Scroll spy `compact`, and Input `textSize` and `tone`.
- Data attributes that only drove styling are gone. The ones other code reads stay.
- Browser targets are now Chrome and Edge 125, Firefox 128 and Safari 17.5.

Also:

- Three plain CSS rules remain outside StyleX, all in `registry/wlkr/slots.css`, for icons and media that apps pass in as children. `pnpm lint` lists them.
- The token lint checks StyleX styles, ESLint runs the StyleX rules on every component, and the rules for writing a component are in docs/design-system.md.
- Data list and Timeline stay server components.
- The whole library's CSS is one cacheable stylesheet of atomic rules, about 33 KB gzipped, instead of component CSS repeated inline in every page.
- Fixed: Button's press shrink and Pixel button's movement ran under reduced motion, and Button's leading icon padding was on the wrong side in right-to-left layouts.

## 0.32.0 — 2026-12-15

The site takes the shape of ui.shadcn.com, in the WLKR look: Home, Docs, Components, Blocks, Charts, Typeset and Create along the header, with search, the GitHub star, the theme toggle and a New button that opens Create. Every old address still works; moved pages redirect.

- Docs. One sidebar with three groups: the pages about the library (a new Introduction, Installation, Design system, a new Changelog page and a new For agents page), the tools (Pixels, Contrast and Animation, at the same addresses) and the full component list with its filter. Every docs page has a Copy Page button for its Markdown and previous and next links.
- Blocks replace Templates. `/blocks` shows each block live at desktop, tablet and phone sizes, with its files, a full-screen view and the install line, and `/templates` addresses redirect. Install names do not change. Three new blocks join the dashboard: Login, Signup and a Sidebar shell.
- Charts have their own page. The eleven chart parts move from Components to `/charts`, one tab per chart type plus one for Chart card and Chart legend, each with examples, View Code, props and accessibility notes. Their component addresses redirect to the tabs and their install names stay the same. Ring meter and Heat grid gain examples.
- Typeset. Tune long-form text on a live article (measure, heading, body and mono fonts, size, leading and flow), shuffle it, and copy the CSS that applies it to a project with the `typography` item. The settings live in the address, so a look can be shared.
- Create. Swap the palette and keep the rules: accent, gray, chart colours, radius and the heading and body fonts, on a live canvas of the components that are on the system. An accent that fails contrast is refused with a suggestion. Get Code gives a theme block of `--wlkr-*` overrides to paste after the `theme` item. A component that does not follow the palette yet says so on its page.
- Fonts. Typeset and Create share one list of open-licence families hosted on the site: Geist, Inter and IBM Plex Sans; Source Serif 4 and Newsreader; Geist Mono, JetBrains Mono and IBM Plex Mono beside the system mono. A family downloads only when it is chosen.
- Search covers the whole site: pages, components, charts and blocks.

New and changed components:

- New: Picker, a setting that shows its value and opens a list of choices. Resting on a choice previews it before you pick it. The Typeset and Create rails are made of it.
- New: Password input, with a show button and optional rules that tick off as you type.
- Field has an `action` slot for a link beside the label, such as "Forgot password?".
- App shell takes `collapsible`: on wide screens the menu button hides the sidebar, which is inert while hidden, and `sidebarOpen` controls it. App header has a `trail` slot for breadcrumbs.
- Crumbs is on the design system. It uses the page font, and `truncate` keeps it to one line with long labels ending in an ellipsis.
- Sidebar group labels end in an ellipsis instead of wrapping over the rows.
- Tokens: `layout-form-w` (360px) sets the width of a sign-in or sign-up form.
- Typography: new `wlkr-prose` class and `--wlkr-typeset-*` variables; defaults unchanged.
- Heat grid draws its cells from the first paint. The sweep plays only for a grid that scrolls into view, so cells never wait on an animation to appear.

## 0.31.0 — 2026-12-15

Interfaces, reduced. The library stops drawing what space can say: no outlines, no shadows and no rules, on the components and on this site. The rules are written down in docs/design-system.md under Reduction.

Breaking changes for installed components:

- Button has no `outline` variant. Use `secondary` for a quiet wash or `ghost` for words alone. Secondary and ghost show `aria-pressed`.
- Card and Stat draw no surface by default: no fill, padding or radius. Pass `tint` to set one on a flat tint of the page. Chart card passes it through.
- Input, Textarea, Select, Number input and the inline Command menu draw no box and no line, and have no side padding. A wash appears under the pointer and on focus, with the caret in the focus colour. Give every field a label or a placeholder. Textarea has no resize grip and grows with its text where the browser allows.
- Menus, popovers, tooltips, dialogs and the command list have no border and no shadow; they are a tint a step further from the page than a panel. The three shadow tokens resolve to `none`.
- Charts draw no grid or axis lines, and a chart with one series is drawn in ink, not blue: Bar chart, Line chart, Sparkline and Ranked bars. Two or more series keep the palette.
- Stat values use the page font with tabular figures, not mono. Data list gains `tabular` for amounts and dates; `mono` stays for ids and code.
- The app frame draws no hairlines between its regions, Tabs has no strip underline or tab outlines, and Feed has no row dividers. Segmented, Chip, Icon button, Alert, Accordion, Spotlight card and Tilt card lost their outlines. Shortcut keys are plain letters.
- Tokens: corners are tighter (4px controls, 6px overlays, 8px panels); `surface-raised` is a tint in both themes; `surface-overlay` is a further step; `fill-secondary` is a wash; `content-tertiary` meets 4.5:1; `chart-grid` and `chart-axis` are transparent.

Also:

- New: QR code. Encoded in the component with no dependency, drawn as one shape in the page's ink, rendered on the server.
- Menu and Command menu rows now look and behave the same: the active row gets a wash and full ink, and a Menu separator is a pause of space.
- Card captions sit close to their title and are 13px. `--wlkr-card-gap` sets the spacing between a card's blocks.
- The site has a new home page and one reduced header and footer on every page.
- Fixed: a hydration mismatch in GitHub star.

## 0.30.0 — 2026-12-04

Seventeen new components, all on the design system, each with examples and a board on /system.

- Inputs: Slider, Number input with steppers, Rating with half stars, Dropzone for files, and Toggle, a button that stays pressed.
- Layout and structure: Accordion, Split pane with a draggable divider, Timeline, Data list for a record's details, Alert and Empty state.
- Charts: Bar chart, Donut chart, Gauge and Stacked bar, all on the chart palette with keyboard readouts or a legend, so colour is never the only cue.
- Effects: Spotlight card, whose glow follows the pointer, and Tilt card, which leans toward it. Both stay still for touch and reduced motion.

## 0.29.1 — 2026-12-03

A polish pass over the Dashboard template and every component it uses, in five rounds.

- Worst-case data. Long names, emails, huge counts, empty lists and right-to-left text no longer break the dashboard. Stat readings shrink to fit instead of wrapping mid-number, and trends show their real direction. Ranked bars show values past 100% or below zero as they are. Badge counts get separators and stop at 999+. Avatar initials handle emoji, accents and name suffixes, show a person icon when there is no name, and AvatarGroup takes `max` to fold the rest into +N. Long tab labels are capped and the tab strip fades the side with hidden tabs. Table text columns keep a readable width and the new TableEmpty fills an empty table. The status bar stays on one line on a phone. Checklist and Feed have empty states and Sidebar hides empty groups. The Dashboard template takes its data as a prop.
- Layout shift. Template previews no longer jump the page down while they load. Shortcut keycaps take the same room on every platform, and a page that sets `data-wlkr-platform` on the root shows the right ones from the first frame.
- Phones. The template runs edge to edge with room for the notch and home bar. No grey flash on tap, no text selection on a long press, taps fire at once, fields no longer zoom the page in, scroll areas no longer drag the whole page, and sidebar items, status bar links and legend items show a pressed state on touch.
- Motion. The search menu opens with no animation. Sparklines draw once instead of every time a tab comes back. Popovers, menus and tooltips grow out of their trigger and close quicker than they open; only the first tooltip in a row eases in. The drawer slides in solid. Progress bars animate without relaying out. With reduced motion, overlays fade instead of moving.
- Feel. Tooltips are quicker, and every pressable control, sidebar items included, answers a press the same way.

## 0.29.0 — 2026-12-03

- Templates. Whole pages assembled from the library's components, shown live at /templates with desktop, tablet and phone previews in light and dark and a full-screen view, and installed as a page with one shadcn command. The first is Dashboard: an app frame with header search, an icon rail, a sidebar, closable tabs, KPI cards with trends, a time-series chart, ranked bars, recent activity, a side panel and a status bar.
- The app frame: App shell, App header, Nav rail, Sidebar, Side panel and Status bar, with Page layout for the heading and blocks inside it. The side panel is 288px wide and moves under the content at 1100px, the sidebar becomes a drawer at 900px and the rail joins it at 640px.
- Charts, brought over from Bach Bench: Chart card, Chart legend, Line chart and Ranked bars, drawn in SVG with pointer and keyboard readouts.
- The Essentials are complete. Form controls: Checkbox, Radio group, Switch, Textarea and Field. Overlays: Dialog, Popover, Tooltip and Sheet. Display: Tabs (page tabs and closable open views), Badge, Table, Avatar, Separator and Skeleton.
- Data pieces: Feed, Progress, Checklist and Action list.
- The design system gains layout tokens for app frames, an eight-colour chart palette with grid, axis and trend roles, and a `surface-scrim` role, with Layout and Chart patterns in docs/design-system.md and live sections on /system.
- Command menu, Shortcut, Sparkline and Status dot are on the design system. Command menu can also be an inline search field. Stat can show a trend and a small chart. The status dot is round by default, the sparkline is a smooth chart-coloured line and keycaps are smaller.
- `pnpm lint` also checks that templates hold composition and data only. `pnpm install:proof <item>` installs any item into a fresh Next.js project and builds it.
- Fixed: Button `asChild` rendered from a server component; Escape in a Combobox inside a Dialog or Sheet closing the whole overlay; Menu popups overflowing on phones; the site header overflowing on small screens.

## 0.28.0 — 2026-11-23

- All ten basics are on the design system: Button, Icon button, Segmented, Select, Input, Combobox, Chip, Menu, Card and Stat use only WLKR tokens, pass the token lint, install the theme with them, and each has per-variant examples and a board on /system.
- Every control shares one scale. A Button, Input, Select, Segmented, Combobox and Menu trigger of the same size are the same height, with the same padding, text, radius and focus ring. Size names follow Button: `xs`, `sm`, `default` and `lg`.
- Two shared patterns are documented in docs/design-system.md: the overlay pattern (Combobox and Menu popups, later popovers, tooltips and dialogs) and the surface pattern (Card, Stat and other raised containers).
- A `color-scheme` token keeps native controls in step with light and dark.
- Unpressed chips use secondary text, which meets the 4.5:1 contrast target.
- The theme and Button were proven to install into a fresh Next.js and shadcn project.

## 0.27.0 — 2026-11-23

- Design tokens. `lib/tokens.ts` is now the only place a colour, size, space, radius, shadow or timing is written. Primitives (a neutral gray ramp, green, red and amber) sit under semantic roles for surface, content, border, fill, action, brand and status that switch between light and dark on their own. One control scale (24, 28, 32 and 36px, with matching padding, text, icon and gap) is shared by every control. shadcn/ui's own variable names stay as aliases.
- The `theme` registry item installs the full token set, and system components list it as a dependency so it always comes with them.
- A System page at /system renders every token live in both themes: palette, colour roles, type, space, radius, elevation, motion, the control scale, a board of every Button variant and size, and which components are on the system so far.
- Button is the first component on the system and the model for the rest. Icon-only sizes now require an `aria-label` at the type level.
- `pnpm lint` fails when a component marked `system: true` uses a raw colour, a non-token variable, a palette primitive, a token fallback, a raw duration or easing, or a pixel value over 2px. `docs/design-system.md` is the recipe agents follow.

## 0.26.4 — 2026-11-23

- Liquid tabs no longer show a bump on the selected pill's edge. The thin neck that joins the drop mid-travel now stops short of the drop's ends, so the goo filter can't swell it past the resting shape.

## 0.26.3 — 2026-11-23

- Large buttons are 36px tall with 12px side padding, one step above default instead of a jump. The scale is now 24, 28, 32 and 36px tall with 8, 10, 12 and 12px padding, and every size keeps the 6px radius (5px at xs).

## 0.26.2 — 2026-11-23

- Button spacing follows one scale: side padding grows 8, 12, 14 and 24px across xs, sm, default and lg, and large buttons and their icon twins round to 8px. Large keeps 14px text and 16px icons. A leading icon trims the padding on its side.

## 0.26.1 — 2026-11-23

- The basics now use the page's own font instead of falling back to Arial in projects that don't expose `--font-sans`.
- Icon-only buttons keep their square size inside example frames.
- A pressed button scales as one piece, so its label and icon no longer move at different rates.
- Large buttons use 15px text and 18px icons, completing the 12, 13, 14, 15px scale.
- The install line is a framed box with plain text tabs for pnpm, npm, yarn and bun.
- The Button "As child" example links within the page instead of leaving it.

## 0.26.0 — 2026-11-23

- Component pages are rebuilt around examples. The top preview and every example sit in a framed Preview / Code switch, and a component can list focused examples, each in its own section with a sentence on when to use it and the exact code shown. Previous and next arrows sit beside the title, and long union types in the API table wrap between options instead of running off the page.
- Button now has six variants (default, secondary, outline, ghost, destructive, link) and four sizes (xs, sm, default, lg), each with a square icon twin (icon-xs, icon-sm, icon, icon-lg). Destructive is a soft red tint, loading keeps the variant's own colour, and disabled fades the real button. `solid` is now `default`, `quiet` is now `ghost` and `md` is now `default`.

## 0.25.0 — 2026-11-23

- Ten everyday basics ported from Bach Bench, taking the collection to 79: Button, Icon button, Segmented, Select, Input, Combobox, Chip, Menu, Card and Stat. A new Basics category comes first in the sidebar.

## 0.24.0 — 2026-11-20

- 20 new original components, taking the collection to 69: Pixel button, Pixel checkbox, Tag input, Pixel rating, Dial, Pixel calendar, Pixel canvas, Command menu, Crumbs, Pop menu, Hint, Dither dialog, Pixel spinner, Sparkline, Ring meter, Diff view, Split flap, Segment display, Binary rain and Pixel burst.

## 0.23.0 — 2026-11-20

- 28 new original components, taking the collection to 49: Scrub input, Code input, Pixel slider, Liquid switch, Dock, Scroll spy, Steps, Pager, File tree, Scroll progress, Toaster, Status dot, Pixel skeleton, Shimmer text, Countdown, Pixel bars, Heat grid, Pixel avatar, Secret field, Typewriter, Marker, Terminal, Compare, Pixel wave, Dither field, Pixel trail, Dissolve and Magnetic.
- The gallery is now a component library site. A persistent sidebar groups every component (Actions, Inputs, Navigation, Feedback, Data, Text, Media, Effects, System) with a filter and ⌘K; each component has its own page at `/components/<name>` with a live preview and replay, an install line in pnpm, npm, yarn or bun, usage, an API table, behaviour notes, source, related components and previous/next links. The home page leads with featured live demos and the full catalog.
- Each component page has its own title, description and share image, and the site publishes a sitemap. Old `/#name` links and root Pixels share links redirect to their new homes.
- One file per component (`registry/meta/<name>.ts`) is now the single source for its page, its sidebar entry and its registry item. `pnpm registry:build` regenerates `registry.json` and the site index from those files.
- Install lines use the registry URL, so they work in any shadcn project without configuring a namespace. `@wlkr/<name>` still works once the namespace is added.
- The page-per-component API replaces the hand-written tables in `docs/interface-components.md`.

## 0.22.0 — 2026-11-20

- Ten new original components, each in the registry and the gallery: Dot field, Pixel image, Dot matrix, Pixel progress, Liquid tabs, Ticker, Decode text, Rolling number, Hold action and Shortcut. The collection is now 21 originals plus typography and the theme (23 items).
- Gallery: the component index is grouped (pixels, motion, text, actions, display, system) and scrolls on short screens. The search hotkey is the new Shortcut component, shown as a live ⌘K / Ctrl K hint.
- Release script: the build receipt accepts any catalog of 15 or more registry files, so the larger registry can replace the earlier 15-file release. The exact catalog match and per-file hash checks are unchanged.
- New [interface component API](docs/interface-components.md).
- Next.js moves to the patched 16.4.6 release.
- Automated test scripts are removed. The release gate still builds the registry and site, lints, type-checks and confirms that generated files match what is committed.

## 0.21.0 — 2026-11-12

- The header, browser icons and social previews use the WLKR.SI Open Lens mark instead of the old six-cell mark. The header mark plays the same quick liquid hover bounce as wlkr.si.

## 0.20.0 — 2026-11-12

- Gallery: the WLKR loader shows the liquid loop by default, with Loop/Hover bounce playback, a Liquid switch, and Usage code that is a complete hover example for Hover bounce.
- Loader: clearing `frame` replays a hover bounce without a restart key, and a held frame always redraws, so switching from a running loop to a held pose never leaves the arc where the loop left it.
- README component table lists the liquid and bounce props.
- The closed rest pose renders as the plain vector mark, so small loaders and logos stay crisp; liquid pieces and the surface-tension filter appear only while the mark moves or holds a turned frame.

## 0.19.0 — 2026-11-12

- Quicker hovers: Hover bounce no longer passes through first. The arc kicks forward, bounces off the bowl at first contact and settles in about 350 ms. Hover once defaults to a 650 ms pass; Loop keeps 1,800 ms. Cycle duration now goes down to 300 ms.

## 0.18.0 — 2026-11-12

- Hover bounce: with liquid mode and `bounce`, the arc makes one full pass, keeps its speed into a second attempt, strikes the bowl at first contact, squashes in while the bowl jiggles, rebounds and settles into the symbol. The animation room adds Hover bounce playback.

## 0.17.0 — 2026-11-12

- Liquid Open Lens: with `cutThrough`, the bowl parts only where the arc passes, pinches its inner material into a floating drop and seals behind it with a damped ripple. Surface tension fuses nearby shapes so pieces neck, snap and reconnect.
- Animation room: Goo, Squish and Ripple controls replace the rigid opening-angle, open/close and split-gap controls. Older settings links keep their look and playback and take the liquid defaults.

## 0.15.2

- Follow the viewed gallery section with the sidebar indicator and `aria-current`, including native anchors, manual scrolling, filters and layout changes. Navigation updates keep focus and URLs unchanged.

## 0.15.1

- Remove repeated gallery hero and idle sidebar taglines.
- Give the collection action a 44px touch target.

## 0.15.0 — 2026-11-12

- Added Flat SVG for exact transparent 8/16/32 bitmap downloads, with unit rectangles and 16-pixel cells matching the released CLI.
- Theme resolves the current rendered opaque foreground into the file; explicit ink is retained. Export captures click-time artwork without changing ink, history or sharing.

Source release; live deployment is qualified separately. Projected SVG/PNG snapshots, grid downloads, registry, dependencies and released CLI contracts are unchanged.

## 0.14.0 — 2026-11-12

- Added an optional CSS disclosure using the existing CopyCommand control. It exports the selected opaque pair as normalized --foreground/--background variables without applying or adjusting colours.
- Pair changes reset copy feedback; denied clipboard access retains exact keyboard-focusable, selectable output.

Source release; live deployment is qualified separately. Preview, AA choices, sharing, registry, dependencies and released CLI contracts are unchanged.

## 0.13.0 — 2026-11-12

- Added a compact Examples popover with original Spark 8, Robot 16 and Orbit 32 editable masks. Choosing an example retains ink, replaces artwork in one Undo/Redo step and invalidates pending grid imports.
- Robot preserves the exact original portable-pixels grid; no network request is made when choosing examples.

Source release; live deployment is qualified separately. Registry, codec, exports and CLI contracts are unchanged.

## 0.12.0 — 2026-11-12

- Added a compact Transform disclosure for horizontal/vertical flips and clockwise 90° rotation on 8/16/32 masks. Each exact cell permutation keeps ink and size, uses the existing one-step Undo/Redo history and invalidates pending grid imports.

The package remains private; the GitHub source tag follows live acceptance. Registry, codec and CLI contracts are unchanged.

## 0.11.0 — 2026-11-12

- Added native Open grid for bounded local 8/16/32 UTF-8 dot/hash files, sharing the unchanged CLI parser. Valid imports retain ink and replace artwork in one undo step.
- Discarded stale reads after newer editor intents, file selections or unmount; malformed, cancelled and oversized files preserve artwork. No uploads, persistence or dependencies.

The package remains private; the GitHub source tag follows live acceptance. Registry items and CLI behavior are unchanged.

## 0.10.0 — 2026-11-11

- Added a dependency-free Node 24+ Contrast CLI reusing the browser math and optional deterministic AA text choices. JSON retains exact ratios and explicit threshold booleans; human output rounds display only.
- Added focused Use CLI instructions and agent discovery, with native command, threshold, malformed-input and suggestion tests in the release gate.

The package remains private; the GitHub source tag follows live acceptance. Browser behaviour and registry items are unchanged.

## 0.9.0 — 2026-11-11

- Added Download grid for the current Pixels mask, with exact dot/hash rows, one final newline and a size-based text filename accepted by the existing CLI. Ink remains separate in links and CLI flags.
- Linked Use CLI to usage instructions.
- Kept projected browser SVG/PNG snapshots and the canonical codec unchanged, with serialization and browser-download-to-CLI verification.

The package remains private; the GitHub source tag follows live acceptance. Registry items are unchanged.

## 0.8.0 — 2026-11-11

- Added a dependency-free Node 24+ Pixels CLI using the existing canonical mask codec, with bounded grid-file or token inputs and URL, JSON and flat-grid SVG output. Theme-relative URL/JSON ink remains null; SVG requires explicit ink.
- Added CLI source discovery on Pixels and in agent documentation, with file/process safety and geometry/colour tests included in the release gate.

The package remains private; the GitHub source tag follows live acceptance. Browser snapshot exports and registry items are unchanged.

## 0.7.0 — 2026-11-11

- Added primary-domain canonical, Open Graph and Twitter metadata for the gallery, Pixels and Contrast, with distinct static Geist previews.
- Extended release receipts to verify the gallery and all three preview images on both hosts while retaining compatibility with existing receipts.

The package remains private; the GitHub source tag follows live acceptance. Registry items are unchanged.


## 0.6.0 — 2026-11-11

- Added optional normal-text AA colour choices generated by bounded 5% RGB mixes toward black and white; the selected text colour changes only after Apply.

The package remains private; the GitHub source tag follows live acceptance. Registry items are unchanged.


## 0.5.0 — 2026-11-11

- Added /contrast, a focused opaque sRGB text/background pair checker with WCAG 2.2 AA/AAA outcomes, canonical colour-pair links, and copyable CSS.
- Added exact byte receipts for /contrast alongside /pixels on both hosts, without changing the 15 registry hashes; older receipts remain valid.

The package remains private; the GitHub source tag follows live acceptance. Registry items are unchanged.


## 0.4.0 — 2026-11-11

- Added `/pixels`, a focused drawing page reusing the gallery editor, artwork state, code and image exports. React code is available on request.
- Added gallery navigation and agent documentation for Pixels; new canonical links open the focused page while existing root v1/v2 links remain supported.
- Added exact focused-page verification on both release hosts with backward-compatible baseline and rollback receipts.

The package remains private; the GitHub source tag follows live acceptance. Registry items are unchanged.

## 0.3.0 — 2026-11-11

- Added practical 8×8, 16×16 and 32×32 masks with centred resize/crop, reversible size and ink changes, and a scrollable 1,024-cell detail editor with pointer Pan and one keyboard tab stop.
- Added approved ink choices and validated custom hex colour, isolated from editor controls, with a contrasting artwork backdrop and transparent image exports.
- Added bounded versioned links preserving size and explicit colour across display themes while keeping legacy v1 links unchanged.
- Generated React examples now reproduce the artwork and colour wrapper and are type-checked against the unchanged component API.
- Preserved immediate first-load anchor navigation and keyboard focus when undoing across grid sizes.

The package remains private; a GitHub source tag follows live acceptance. Registry contracts and the legacy installation namespace are unchanged.

## 0.2.0 — 2026-11-11

- Added an 8×8 pixel mask editor with pointer/keyboard drawing, erasing, bounded undo/redo, and reversible Clear/Reset.
- Kept anchor navigation immediate so shared artwork is stable before editing.
- Added explicit sharing through compact validated canonical mask URLs, clean recipient undo history, invalid-link feedback, and a selectable clipboard fallback.
- Added real transparent SVG/PNG snapshots of the rendered pixel frame and React examples containing the actual edited mask.
- Made command scrollers keyboard accessible and updated gallery family/navigation links to WLKR.SI.
- Added guarded static releases: exact source receipts and all 15 registry hashes checked on both gallery hosts, owned-failure rollback verification, local locking, and observed-conflict protection. The runbook documents Wrangler's non-atomic concurrency limitation.
- Patched vulnerable build-tool dependencies; the dated dependency audit documents remaining lower-severity findings.

Existing registry contracts, legacy installation namespace, attribution, and licenses are preserved. This private package version identifies a GitHub source/gallery release; it does not publish an npm package. Tags and deployment receipts are recorded only after live acceptance.

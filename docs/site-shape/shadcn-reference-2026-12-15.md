# shadcn reference: site skeleton (2026-12-15)

Structure, placement and behaviour of ui.shadcn.com for wlkr/ui to copy. Never copy its text, colours or assets.
Sources: 8 user screenshots; shadcn-ui/ui apps/v4 at e6e247e (2026-12-15, MIT), read only; live site measured at 1440x900 and 390x844.
Units are CSS px (Tailwind 1 = 4px). Breakpoints: sm 640, md 768, lg 1024, xl 1280, 2xl 1536, 3xl 1600.

**Screenshot caveat.** The screenshots render at about 1.5 device px per CSS px. That puts the viewport near 1160px (lg), not 1440 (xl).
So they show lg states. At 1440 the live site adds the docs table of contents, says "Search documentation..." and shows the Typeset docs panel instead of its Get Code button.

## 0. Shared shell

- Root column: header, main (flex-1), footer. Root: `min-h-svh flex-col`. When a page contains `[data-slot=designer]` (Typeset, Create), the root becomes `h-svh overflow-hidden` and the footer hides.
- Header height: 56 below 1024, 64 at 1024 and up. Footer height: 56, or 96 at 1280 and up.
- `container`: centred, max-width 1400 (1536 at 3xl), padding-x 16 (32 at lg). `container-wrapper`: full width, padding-x 8.
- Anchors: `html { scroll-padding-top: header-height }`. Sections also use `scroll-mt-24` (96).
- Footer: one centred credit line, 12px (14 at sm). Hidden on docs pages and designer pages.
- Toasts: top-centre. Tooltips open with 0 delay.
- Hero (`PageHeader`, shared by Home, Blocks and Charts): a centred column inside `container`. Padding-y 32, 64 at md, 80 at lg. Gap 8, 16 at xl. Order: announcement pill badge (link), h1, description, actions row.
  - h1: 30px, 48px at xl, semibold, tight tracking, max-width 768 (Home 896).
  - Description: 16px, 18px at sm, text-balance, max-width 896.
  - Actions: gap 8, padding-top 8, a primary button (h35) then a secondary button.
  - Live hero on /blocks at 1440: 383 tall.
- `PageNav` (the tab row under the hero on Blocks and Charts): `container`, flex, justify-between, gap 16, padding-y 16 (64 tall live). Its id is the anchor the hero's primary button jumps to.

## 1. Header

- `sticky top-0 z-50`, full width, background colour, no border. Inner row: flex, items-centre, padding-x 24. On designer pages the container is `max-w-none` (edge to edge).
- Order, left to right:
  1. **Phone/tablet, under 1024:** a "Menu" trigger (a 16px two-bar icon plus the word "Menu", 18px medium) instead of the nav.
  2. **1024 and up:** main nav. 8 ghost sm links, padding-x 10, gap 0, in this order: Home `/`, Docs `/docs/installation`, Components `/docs/components`, Blocks `/blocks`, Charts `/charts/area`, Directory, Typeset `/typeset`, Create `/create`. The active link (pathname === href) gets `data-active`. A new-page flag adds a dot.
  3. Right cluster: `ml-auto`, gap 8, takes flex-1 and justify-end from 768.
     - **Search trigger:** shown from 768. Button h32, rounded-8, muted fill, no border. Width 100%, 192 at md, 160 at lg, 256 at xl. Label "Search..." below 1280 and "Search documentation..." at 1280 and up. No kbd hint is drawn.
     - Separator: vertical, 16 tall, margin-left 8, shown from 1024.
     - **GitHub:** ghost sm, h32. Icon plus the star count (12px, muted, tabular, "131k" format, refreshed daily, 42px skeleton while loading).
     - Separator.
     - **Theme toggle:** 32 square ghost icon (half-filled circle). Toggles light/dark.
     - Designer-only actions (see section 7).
     - Separator, then **New**: primary sm, h31, rounded-8, plus icon and "New", links to `/create`. Hidden on designer pages.
- **Search dialog** (cmdk). Opens with ⌘K, Ctrl+K or `/`, or by clicking. Panel: rounded-12, padding 8 with padding-bottom 44, 4px ring, no overlay, list min-height 320. Bottom bar: h40, border-top, kbd hints for the selected item's action (Enter to go, ⌘C to copy).
  - Groups: Pages (the nav items), every docs folder (component rows get a dashed-circle icon), colours, blocks, styles.
  - ⌘C copies the highlighted item's payload: an install command for components and blocks, a class for colours.
  - Typing is debounced 500ms.
- **Phone (390 live):** header 56 tall. Shows only Menu (x24), the GitHub count, the theme toggle and New. No search; reach it through the Menu.
  - The Menu trigger opens a popover. It fills the available viewport: no radius or border, background/90 with backdrop blur, no open animation, 14px below the header.
  - Popover body: padding 24, sections gap 48. "Menu" (the nav items), "Sections", then each docs folder. Each section has a 14px muted label over 24px medium links, gap 12.
  - The icon's two bars rotate ±45° into an X over 100ms.
  - Tapping a link navigates and closes the popover.
  - Touch targets grow by 8 on every side on coarse pointers (`extend-touch-target`).

## 2. Docs layout (`/docs/...`)

- Grid inside `container-wrapper`: one column below 1024. From 1024: `grid-cols-[288px_minmax(0,1fr)]` (`--sidebar-width` 288). `--top-spacing` is 0, or 16 at lg.
- **Left sidebar (1024 and up):**
  - Position: `sticky top: header+9.6`, height `100svh − 160`, overflow hidden with an inner scroller (scroll-fade edges, no scrollbar).
  - Menu width 224, padding-left 10. The first group has padding-top 48.
  - Divider: a 1px vertical line 8px from the right edge, starting 48 down, fading at both ends.
  - Groups, each a 12px muted label over items:
    1. "Sections": Introduction, Components, AI Elements, Installation, Theming, CLI, Typeset, Skills, Registry, Changelog. Active matches by prefix (`/docs` matches exactly).
    2. The docs folders: Components, AI Elements, Get Started, @shadcn/react, @shadcn/helpers, Forms, Utilities, Registry. Items gap 2. Active matches exactly.
  - Active item: a filled rounded pill. New pages get an 8px dot.
  - Each item's hit area spans the full 224 width.
  - Scroll memory: sessionStorage stores {pathname, scrollTop}. On a new route the sidebar scrolls the active item to its centre, but only if it is offscreen.
  - Live at 1440: sidebar x8, w224, top 74, h740.
- **Content column:** mx-auto, max-width 640 (live x400–1040 at 1440). Padding-x 16 on phone, 0 from md. Padding-y 24, 32 at lg. Gap 24.
  - Body text: 16.8px on phone, 15px from sm. Prose is styled by a `typeset` class.
- **Page header**, top of the content column:
  - Row 1: h1 (30px semibold) on the left. On the right (`.docs-nav`), gap 8:
    - **Copy Page split button**, from 640 only. Secondary, h28 (32 below md), 12.8px text.
      - The left half "Copy Page" copies the page's raw markdown; its icon turns to a check for 2s.
      - The right half is a chevron that opens a dropdown, aligned to the end, with no animation: View as Markdown (`{url}.md`), Open in v0, Open in ChatGPT, Open in Claude, Open in Scira.
      - A 1px separator sits between the halves. On phone the chevron is a popover (w208, blurred) with large rows.
    - **Previous / Next:** 28 square secondary icon buttons (32 on phone), always shown when a neighbour exists. Neighbours come from page-tree order. Changelog has none.
  - Row 2: description, muted, 16.8px (16 at sm), max-width 80% at md.
- **Bottom pager** (640 and up): a row 64 tall. Secondary sm buttons: "← Prev title" on the left, "Next title →" on the right (`ml-auto`).
- **Table of contents (1280 and up):**
  - Right column 288 wide, `sticky top: header+1`, height 90svh, padding-x 32. Live at 1440: x1144–1432.
  - Label "On This Page" (12px muted), then links at 12.8px muted. Depth 3 indents 16, depth 4 indents 24.
  - Active link: foreground and medium weight, from an IntersectionObserver with root margin `0 0 -80% 0`.
  - Below the TOC, a promo card (drop it).
  - A dropdown variant ("On This Page" button) exists in code but no page uses it.
- **Phone:** no sidebar (use the header Menu), no TOC, no Copy Page. The prev/next icons stay. Footer hidden.
- **Component pages:** `/docs/components/{base}/{slug}` with base `radix|base|aria`. Above the prose sits a base-switch link row (gap 24, logo on the right). Drop it.
- Callouts, code blocks with package-manager tabs (pnpm/npm/yarn/bun, plus copy) and card grids are MDX content, not layout.

## 3. Components index (`/docs/components`)

- Uses the docs layout. Prose, in order: h1 and description, h2 "New Components" with its list, h2 "All Components" with its list, then a closing line linking to Directory (drop it).
- List grid: 2 columns, 3 from md. Gap 16; column gap 32 at md, 64 at lg, 80 at xl; row gap 24 at lg. Margin-top 32.
- Each entry is a text link: 18px medium (16 from md), underline on hover with offset 4, blue 8px "new" dot. No cards, no previews.
- The sidebar "Components" group lists the same pages.

## 4. Blocks (`/blocks`)

- **Hero:** announcement pill, h1, description. Actions: primary "Browse Blocks" (`#blocks`) and secondary "View Components" (`/docs/components`).
- **Tab row** (`PageNav id="blocks"`):
  - Left: links in a horizontal scroll area (invisible scrollbar). Featured `/blocks`, Sidebar `/blocks/sidebar`, Login `/blocks/login`, Signup `/blocks/signup`. Dashboard and Authentication exist but are hidden.
  - Link style: h28, padding-x 16, 16px medium, muted. The active link and hovered links turn foreground. No underline or pill.
  - Right: secondary sm "Browse all blocks" (`/blocks/sidebar`), margin-right 28, shown from 1024.
- **Body:** `container-wrapper` with a soft gradient section background and padding-y 48 from md, then `container`. Blocks are stacked with gap 48, 96 from md.
  - Featured shows dashboard-01, sidebar-07, sidebar-03, login-03 and login-04, then a centred outline button "Browse more blocks" (padding-y 24).
- **URL scheme:**
  - `/blocks` shows Featured. `/blocks/{category}` shows all blocks in that category, statically generated.
  - Each block has the anchor `#{block-name}`.
  - The bare preview is at `/view/{style}/{block-name}`.
- **Block viewer**, one per block: wrapper `id={name}`, flex column (column-reverse below md), gap 16. `--height` is the block's iframeHeight (default 930; dashboard-01 is 1000 live).
  - **Toolbar (1024 and up only):** h32, padding-left 8, padding-right 24, gap 8. Live: 1336 wide at x52. In order:
    1. Tabs **Preview | Code**: list h32, padding 4, two equal triggers h24, 12px.
    2. Separator, 16 tall, margin-x 8.
    3. **Description**: the block's description, trailing full stop removed. 14px medium, links to `#{name}`, underline on hover, flex-1, left-aligned. Wraps to 2 lines when narrow.
    4. Right group (`ml-auto`, gap 8): a bordered box h32, padding 3, holding a single-select toggle group with gap 4 and 24 square items:
       - **Desktop** (100%), **Tablet** (60%), **Mobile** (30%). Choosing one switches the view to Preview and resizes the preview panel to that percentage. Default 100%.
       - Separator, then **Open in New Tab** (fullscreen icon): a link to `/view/{style}/{name}`, target _blank. It is not true fullscreen.
       - Separator, then **Refresh Preview** (rotate icon): remounts the iframe by bumping its key.
    5. Separator, margin-x 4. Then the **install line**: an outline sm button, padding-x 8, with a terminal icon and the text "npx shadcn add {name}". Click copies `npx shadcn@latest add {name}`; the icon becomes a check for 2s.
    6. Separator, then Open in v0 (drop it).
  - **Preview view (1024 and up):** height `--height`.
    - Background: a 1px dot grid every 20px, inset 16 from the right.
    - A horizontal resizable group: panel 1 holds the iframe (default 100%, minimum 30%, rounded-12, border); panel 2 is empty (default 0%). Drag the handle to resize.
    - The iframe loads lazily at full width.
  - **Code view:** height `--height`, margin-right 14, rounded-12, border, code background.
    - Left: a file tree 288 wide. Header "Files", h48, border-bottom. Collapsible folders open by default. Rows are flat and full-bleed; the active row is tinted.
    - Right: a caption h48 with a language icon, the target path and a 28px copy button on the right. Below it, the highlighted code scrolls vertically.
    - The first file is selected by default.
  - **Below 1024:** no toolbar and no live preview. A row shows the description (one line, 14px medium) with the block name in 12px mono, muted, on the right. Below it, a static screenshot (light/dark pair) in a rounded-12 border, or the live component when the block's meta says `mobile: "component"`.

## 5. Charts (`/charts/{type}`)

- **Hero:** announcement, h1, description. Actions: primary "Browse Charts" (`#charts`) and secondary "Documentation" (`/docs/components/chart`).
- **Type tabs** (`PageNav id="charts"`): Area Charts, Bar Charts, Line Charts, Pie Charts, Radar Charts, Radial Charts, Tooltips.
  - Same link style as the Blocks tabs (h28, padding-x 16, 16px medium, muted, active in foreground).
  - Each link goes to `/charts/{type}#charts`, so a tab click lands scrolled to the tab row.
  - Scroll area max-width 600 below 1024. No right-side button.
- **URL scheme:** `/charts/{area|bar|line|pie|radar|radial|tooltip}`, statically generated; anything else 404s. The header's "Charts" link goes to `/charts/area`.
- **Grid:** inside `container`, padding-bottom 24. One column below md with gap 40. 2 columns at md (gap 24), 3 at lg, gap 40 at xl.
  - Always 12 slots. Unused slots render as dashed, rounded aspect-square placeholders, from 1280 only.
  - The first chart of area, bar and line (the "interactive" one) spans the whole row.
  - Live at 1440: hero chart 1336 wide; then cards 419 wide at x52, 511 and 969, each 504 tall, rows 544 apart.
- **Chart card:** rounded-12, raises its z-index on hover.
  - Toolbar: padding-x 12, padding-y 10, flex.
    - Left: type icon (14px) and the type name ("Area Chart"), 13px muted.
    - Right, gap 8: a 24 square ghost **copy** button (tooltip "Copy code", check for 2s), a separator (16 tall, from md), and an outline **View Code** button (h24, padding-x 8, 12px, radius 6).
  - Body: an iframe of `/view/{style}/{chart}`, 460 tall, rounded-12, background colour.
- **View Code:** from 768, a right-side sheet 700 wide; below 768, a bottom drawer at max 80vh. Inside: a caption h48 (tsx icon, chart name, copy button, Open in v0 to drop) above the highlighted code, scrolling, with padding 16. The sheet and drawer titles are screen-reader only.

## 6. Typeset (`/typeset`)

- **Shell:**
  - Page variables: `--gap` 16 (24 from md). `--customizer-width` 192 (224 from 2xl).
  - Designer area: padding `--gap` with a top padding of `--gap×0.25`, items-start.
  - Below 768 it is a column. From 768 it is `flex-row-reverse`. The DOM order is DocsPanel, Canvas, Rail, so on screen it reads left to right as **Rail | Canvas | Docs panel**.
  - The page fills the viewport: no page scroll and no footer.
  - Live at 1440: rail x24 w192, canvas x240 w800 h806, docs panel x1064 w352.
- **Header on this page:** no New button and no designer actions, so the header ends at the theme toggle. The container is full width.
- **Rail (a card):**
  - Always dark (`.dark` scope), rounded-16, card/90 with backdrop blur, small size.
  - Width 100% on phone, `--customizer-width` from md. max-height 100%, self-start.
  - Header (from md, border-bottom): the **Menu** picker trigger. It shows "Menu" plus a menu icon, rounded-8, 1px ring.
  - Content: scrolls vertically from md. Controls gap 13 (12 on phone, where they lay out in a row). Separators run full-bleed. In order:
    1. **Measure:** 60ch, 70ch, 80ch, 90ch (max-width 28, 33, 37, 42em). Default 80. Icon ↔. Hidden under 448px.
    2. Separator.
    3. **Heading:** first option is "same as body" (`inherit`, labelled with the body font's name), then a separator, then fonts grouped Sans, Serif, Mono. Default inherit.
    4. **Body:** grouped fonts. Default Geist.
    5. **Mono:** grouped fonts. Default Geist Mono. The font pickers show "Aa" in the chosen font on the right instead of an icon.
    6. Separator.
    7. **Size:** 14px, 15px, 16px, 18px. Default 15.
    8. **Leading:** Tight (1.6), Regular (1.75), Loose (1.9). Default 1.75.
    9. **Flow:** Compact (1em), Regular (1.25em), Airy (2em). Default 1.25em.
  - Footer (border-top, stacked from md, full-width buttons): outline **Shuffle**. Below it, outline **Get Code**, shown only under 1280 because the docs panel replaces it at 1280 and up.
- **Picker field** (the trigger):
  - Shape: rounded-8, 1px ring, padding 10 by 8 from md. On phone: 144 wide, rounded-12, padding 12.
  - Content: a 12px muted label over a 14px medium value (one line). The icon or "Aa" sits 10 from the right.
  - Hover and open both fill it muted.
  - A lock toggle sits 32 from the right. Locked params are skipped by Shuffle.
- **Picker popup** (Base UI Menu):
  - Desktop placement: side right, align start, 20px offset. Rounded-12, dark translucent fill with backdrop blur, padding 6, 208 wide, max-height = available height, scrolls.
  - Rows are radio items with a check on the right. Group labels are 12px.
  - **Live preview:** hovering or arrow-keying over a row applies that value to the canvas without touching the URL, once the pointer settles. Closing or leaving the popup reverts it. Click or Enter commits.
  - A transparent shield over the canvas catches outside clicks, because the canvas is an iframe.
  - Phone: anchored to the whole rail card, side top, centred, width = available − 24. No hover preview.
- **Menu popup:** Shuffle `R`, Light/Dark `D`, separator, Undo `⌘Z`, Redo `⇧⌘Z` (also Ctrl+Y), separator, Reset `⇧R`. The shortcuts work anywhere outside text fields, and keys pressed inside the canvas iframe are forwarded to the parent page. Undo and Redo walk an in-memory stack of URL snapshots.
- **Canvas:**
  - Frame: rounded-16, 1px ring, background colour, fills the remaining space. It holds an iframe of `/preview/typeset/{item}?{params}`.
  - Param changes reach the iframe by postMessage, so there is no reload. Changing `item` reloads it.
  - The sample is a long markdown article (headings, paragraphs, inline code, bulleted and numbered lists, links, code blocks) at the chosen measure, centred.
  - Floating toolbar: bottom-centre, 12 from the bottom, gap 6, two dark pills (rounded-12, padding 4, shadow, blur).
    - Pill 1: numbered buttons **01–05** (Docs, Chat, Article, Changelog, Notes), h28, 12px, the active one filled. Each shows its name in a tooltip above.
    - Pill 2: "Open in New Tab" (icon only below 768), a link to the bare preview URL.
- **Shuffle:** randomises body, heading (including inherit), mono, size, measure, leading and flow, skipping locked params. Never changes `item`. Reset (`⇧R`) clears every param to its default.
- **Get Code**, the same content in two hosts:
  - (a) **Docs panel**, 1280 and up: 352 wide (416 at 2xl). A rounded-16 ringed box, max-height `100vh − 256`, scrolling with fade edges. Below it, a muted "Read the docs" link to `/docs/typeset`.
  - (b) **Drawer**, under 1280: swipes from the right on desktop and from the bottom on phone (max 85svh). Title "Get Code", a one-line description and a "Done" button.
  - Content: a header row (border-bottom) with tabs **Docs | Prompt** and a framework select (Next.js, Vite, …), right-aligned.
  - Docs tab, four numbered steps:
    1. Create the stylesheet: a "Copy typeset.css" button, then an import snippet.
    2. Add the fonts: next/font code for Next.js; for other frameworks, a fontsource install command with pnpm/npm/yarn/bun switches, then CSS.
    3. Preset: a CSS class built from the current values.
    4. Wrap your content: a usage snippet.
  - Prompt tab: one agent prompt with the values baked in, in a scroll box (max 408), and "Copy Prompt".
- **State and URL:** `?body=&heading=&mono=&scale=&measure=&leading=&flow=&item=` via nuqs. Shallow, `history: replace`. Default values are omitted. Invalid values fall back to defaults.
- **Phone (under 768):** the canvas comes first and fills the screen. The rail is a bottom card: no header; controls in a horizontally scrolling row of 144-wide fields; footer row with Get Code on the left and Shuffle on the right, each flex-1, h40 on touch screens.

## 7. Create (`/create`)

- **Shell:** the same designer shell, variables and gaps as Typeset, but with no docs panel. On screen: **Rail | Canvas**; the canvas takes the rest (live at 1440: rail 192, canvas x240 w1176 h806).
  - A loading skeleton mirrors the layout.
  - A welcome dialog shows once on first visit (localStorage), 368 wide, with a single "Get Started" button.
- **Header on this page:** the New button hides. After the theme toggle it adds a separator, then outline **Open in v0** (h31), then primary **Get Code** (from 768). Below 768 only Open in v0 shows, as a primary button.
- **Rail:** same card, header Menu and field design as Typeset. Controls in order, with separators between the groups:
  - **Style**: 8 named styles, default Rhea.
  - **Base Color**: 7 neutrals. **Theme**: the options are filtered by base color. **Chart Color**: same filtered list. The colour pickers show a swatch dot on the right.
  - **Heading**: inherit, then fonts. **Font**: default Inter. Both show "Aa".
  - **Icon Library**: default Lucide. **Radius**: Default, None, Small, Medium, Large.
  - **Menu**: Default, Inverted, Default Translucent, Inverted Translucent. **Menu Accent**: Subtle, Bold (Bold falls back to Subtle when the menu is translucent).
  - Phone only: a **Base** picker (component library).
  - Footer 1, gap 8: outline `--preset {code}` (click copies it and the label shows "Copied" for 2s), outline **Open Preset** ("Open" on phone), outline **Shuffle**.
  - Footer 2 (from 768): full-width primary **Get Code**. In the lg screenshot the rail needs scrolling to reach both footers.
- **Menu popup:** Navigate… `⌘P` (also `⌘K`), Open Preset… `O`, Shuffle `R`, Light/Dark `D`, separator, Undo `⌘Z`, Redo `⇧⌘Z`, separator, Reset `⇧R`. Reset asks first in an alert dialog (Cancel / Reset).
  - Navigate opens a command dialog ("Search", looped) listing every previewable item (components and examples). Picking one sets `item` and loads it in the canvas.
  - Shortcuts pressed in the iframe are forwarded to the parent.
- **Open Preset:** a dialog (a bottom drawer on phone) titled "Open Preset". One input accepts `CODE` or `--preset CODE` and is marked invalid when it can't parse. Buttons: Cancel and Open (disabled until the input is valid).
- **Canvas:**
  - A muted-background frame, rounded-16 with a ring, holding an iframe of `/preview/{base}/{item}?{params}`.
  - The default item is a two-column masonry of example cards (charts, forms, empty state, balance). Live param changes travel by postMessage; the iframe reloads only when base or item changes.
  - Bottom-right: a dark pill with **01 / 02** to switch between the two showcase pages. It shows only while a showcase item is active.
- **Shuffle:** randomises the design keys, weighted, and respects locks. Same `R` shortcut.
- **Get Code** (a dialog): a header toggle **New Project | Existing Project | Theme**.
  - New Project:
    - Template radio grid (Next.js, TanStack Start, React Router, Vite, Astro, Laravel).
    - Base radio grid.
    - Switches: pointer cursor, monorepo, RTL.
    - Footer: a **Prompt | Command** toggle and package-manager tabs, a code box, then a full-width copy button.
  - Existing Project: an apply-mode radio list (Full preset, Theme only, Fonts only), then the matching command with a copy button.
  - Theme: the CSS token block (`:root` and `.dark`) in a scroll box (max 45svh), then "Copy Theme".
- **State and URL:**
  - `?preset={code}` encodes the 10 design keys (style, baseColor, theme, chartColor, iconLibrary, font, fontHeading, radius, menuAccent, menuColor).
  - Kept plain: `base`, `item`, `template`, `rtl`, `pointer`, `size`, `custom`.
  - Individual design params in an incoming URL are folded into the preset. On first load the default preset is written into the URL (replace). After that, changes use `history: push`, shallow.
  - Undo and Redo use an in-memory stack of preset strings.

## 8. Home (`/`), for completeness

- Hero with primary "Get Started" (h35, `/docs/installation`) and secondary "View Components". Padding-bottom 32 at md, 48 at lg.
- Then a full-width `container` (no max-width at lg) holding a 3-column masonry of live example cards (from md).
- Below md, the cards are replaced by one static image 140vw wide (light/dark).

## 9. shadcn-specific: wlkr/ui drops

- **Directory:** the nav item, the `/docs/directory` page (search plus registry list with Add buttons), the closing link on the components index, and the registry-directory group in search.
- **Open in v0:** the blocks toolbar button, the chart code viewer button, the docs Copy Page menu item, the Create header button and `/init/v0`.
- **Copy Page menu extras:** Open in ChatGPT, Claude and Scira. Keep Copy Page and View as Markdown only if wlkr/ui serves `.md`.
- **Docs promo card** under the TOC.
- **Create knobs:** Style (named styles), Icon Library, Menu and Menu Accent. Also preset codes (`?preset=`, the `--preset` copy button, Open Preset, the O shortcut) and the Existing Project / apply-mode tab.
- **Radix / Base UI / React Aria switch:** the docs base switcher, `/docs/components/{base}/...` URLs, Create's Base picker and Base grid, and the UI SDK option.
- **Create Get Code extras:** template grid, monorepo, RTL and pointer switches, and skill-install prompts. wlkr/ui's equivalent is its own install line.
- **Smaller extras:**
  - The welcome dialog on Create.
  - The announcement pill (keep the slot, write wlkr/ui's own text).
  - The GitHub star count (optional).
  - Styles and colours groups in search.
  - The "AI Elements", "@shadcn/react" and "@shadcn/helpers" sidebar groups, and Skills.
  - The "Sections" list and the page-tree groups duplicate each other: copy the structure, not shadcn's lists.
  - Hidden block categories and the fixed 12-slot chart grid with dashed placeholders.
  - Typeset's Prompt tab and framework select, if wlkr/ui ships a plain CSS file.
- **Inconsistency, don't copy:** the mobile Menu's "Sections" list (it has RTL, MCP and Forms and lacks Typeset) differs from the desktop sidebar's list.

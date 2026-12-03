# The WLKR design system

How components stay on brand. Read this before building or changing any component.

## Where things live

| What | Where |
| --- | --- |
| Every token value | `lib/tokens.ts`, the only place values are written |
| Generated CSS | `registry/wlkr/tokens.css`, from `node scripts/tokens-build.mjs` (runs in `pnpm dev` and `pnpm registry:build`) |
| Installable tokens | the `theme` registry item, filled by the same script |
| The living reference | `/system` on the site, rendered from `lib/tokens.ts` |
| The model component | `registry/wlkr/button.tsx` with `registry/meta/button.ts` and `components/examples/button/` |

## Two layers

- **Primitives** are raw values with no meaning: `--wlkr-gray-600` is `#696969`. Components never use them.
- **Semantic tokens** name a role and point at a primitive per theme: `--wlkr-content-secondary` is gray-600 in light and gray-400 in dark.

Components use roles, so the theme switches without a single `dark:` rule. `.dark` on the root switches everything; `.wlkr-light` or `.wlkr-dark` forces one theme inside a panel.

## The roles

- **Surface:** `surface-page`, `surface-sunken`, `surface-raised` and `surface-overlay`. Pick by depth. `surface-scrim` is the veil behind a dialog or sheet.
- **Content:** `content-primary`, `content-secondary`, `content-tertiary` and `content-inverse`. Pick by importance.
- **Border:** `border-subtle` (dividers), `border-default` (outlines) and `border-strong` (hovered or pressed outlines).
- **Fill:** `fill-subtle`, `fill-hover`, `fill-active` and `fill-secondary`. The first three are translucent washes that work on any surface. Use them for hover, pressed and selected states instead of a solid grey.
- **Action:** `action-primary`, `action-primary-hover` and `action-primary-ink`.
- **Brand and status:**
  - `brand` and `brand-ink`.
  - `focus-ring`.
  - `success`, `danger`, `danger-subtle`, `danger-subtle-hover` and `warning`.
- **Chart:** `chart-1` to `chart-8` (series), `chart-grid`, `chart-axis`, `chart-axis-text`, `chart-positive` and `chart-negative`.

## The scales

| Scale | Tokens |
| --- | --- |
| Controls | `control-h-{xs,sm,md,lg}` (24, 28, 32, 36px), with `control-px-*`, `control-text-*`, `control-icon-*` and `control-gap-*`. Every control (button, input, select, segmented, chip, combobox) uses this one scale, so equal sizes line up. Also `control-border`, `focus-width`, `focus-offset`, `press-scale` and `disabled-opacity`. |
| Space | `space-{0_5,1,1_5,2,2_5,3,4,5,6,8,10,12,16,20}`, a 4px grid |
| Type | `text-{2xs…5xl}`, `weight-{regular,medium,semibold}` and `font-mono` |
| Radius | `radius-md` for controls, `radius-lg` for overlays, `radius-xl` for cards and inline panels, `radius-full` for pills |
| Elevation | `shadow-raised`, `shadow-overlay`, `shadow-dialog` and `z-*` |
| Motion | `duration-{instant,fast,base,slow,slower}` and `ease-{out,in-out,spring}` |
| Layout | `layout-header-h` (56px), `layout-rail-w` (56px), `layout-sidebar-w` (192px), `layout-panel-w` (288px), `layout-statusbar-h` (36px), `layout-gutter` (20px), `layout-gutter-sm` (16px) and `layout-break-{panel,sidebar,rail}` (1100, 900, 640px) |
| Chart | `chart-line-width` (1.75px), `chart-rule-width` (1px), `chart-ring-width` (2px), `chart-point-size` (8px) and `chart-bar-radius` (4px) |

## Surface pattern

Use `surface-raised`, a `control-border` hairline in `border-default`, `radius-xl` and `shadow-raised` for cards, tiles and other raised containers. Pad compact tiles with `space-4` and roomier panels with `space-5`.

Set titles in `text-md` with `weight-semibold` and captions in `text-xs` with `content-secondary`. Stat uses the title style for its label and the caption style for its optional note. Use `text-2xl` and tabular figures in `font-mono` for the value.

## Overlay pattern

Combobox, Menu, Popover, Tooltip and Dialog share these rules for floating panels.

- Use `surface-overlay`, a `border-default` hairline at `control-border` width, `shadow-overlay` and `radius-lg`.
- Give the panel `space-1` inner padding. Where it has options, use the matching control height and `radius-md` for each row. Use `fill-hover` for the active row and `content-primary` for selected text.
- Layer the panel at `z-overlay`. On open and close, transition opacity and a small translate or scale with `duration-base` and `ease-out`. Remove the transition and transform when reduced motion is requested.

## Layout pattern

App frames and templates share these rules. A frame is a header over a row of rail, sidebar, content and side panel, with a status bar underneath.

- Size the regions with `layout-header-h`, `layout-rail-w`, `layout-sidebar-w`, `layout-panel-w` and `layout-statusbar-h`. The content column takes what is left, with `min-width: 0`. Heights include their dividing hairline, so use `box-sizing: border-box`.
- Use `surface-page` for every region and separate them with a `border-default` hairline at `control-border` width. Regions have no radius and no shadow; what sits inside them uses the surface pattern.
- Pad the content and the side panel with `layout-gutter` and use it between their blocks. At `layout-break-rail` and below, use `layout-gutter-sm`.
- An app page's body is a `PageLayout`. In a flush frame it pads itself, and a strip of tabs above it stays put on a hairline. Blocks reflow by the page's own width, not the window's.
- Header and status bar controls come from the control scale: `sm` or `md` in the header, `xs` in the status bar. Rail targets are `control-h-lg` squares.
- Regions give way in order as the screen narrows. At `layout-break-panel` and below, the side panel moves under the content. At `layout-break-sidebar`, the sidebar goes into a drawer and the rail stays. At `layout-break-rail`, the rail joins it in that drawer.
- Queries cannot read variables, so write the number: `(max-width: 900px)`, or `(min-width: 901px)` for the other side. A frame that has to work inside a preview uses the same numbers in `@container` queries. A component's own reflow may use any container width.
- A fixed header or status bar sits at `z-sticky`. A drawer follows the overlay pattern at `z-modal`.

## Chart pattern

Every chart, from a line chart to the mark inside a stat, shares these rules. The marks follow Bach Bench.

- Give series `chart-1`, `chart-2` and so on in order, and keep a series on its colour when others are filtered out. The first six separate in every pair, including for red-green colour blindness. All eight separate from their neighbours. With a seventh or eighth, label the marks directly; past eight, group the rest.
- Colour is never the only cue. Two or more series get a legend, plus direct labels or a table of the values. One series gets neither: the title names it.
- Text uses content roles, never the series colour: `chart-axis-text` for ticks and axis titles, `content-primary` for values and names. Ticks are `text-2xs` and values are tabular figures in `font-mono`.
- Draw grid lines in `chart-grid` and the baseline and axes in `chart-axis`, both at `chart-rule-width`. Draw data lines at `chart-line-width` with round joins. Use one value axis.
- Points are `chart-point-size` across with a `chart-ring-width` ring in the surface colour. Bars round their data end with `chart-bar-radius` and keep the baseline end square. Touching marks keep a `chart-ring-width` gap.
- Use `chart-positive` and `chart-negative` for whether a change is good news, not for which way it points, and show an arrow or a sign with them. Never use them as series colours.
- A chart sits on a surface-pattern container. Its tooltip follows the overlay pattern. Make hover targets larger than the marks, give the same reading to the keyboard, and turn off drawing transitions under reduced motion.

## Building a component

1. Copy the shape of Button: one file at `registry/wlkr/<slug>.tsx` with its CSS in `const styles = \`...\``, class names prefixed `wlkr-<slug>`, and `<style href="wlkr-<slug>" precedence="default">`.
2. Use only `--wlkr-*` semantic and scale tokens. There are no fallbacks: the tokens install with the component.
3. Effects unique to the component (a glow's blur, a spinner's speed) go in its own knobs, named `--wlkr-<slug>-*` and declared at the top of the root rule. Those are the only place a literal value may appear.
4. Shared behaviour comes from tokens, not reinvention:
   - Focus: `outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset)`.
   - Press: `transform: scale(var(--wlkr-press-scale))`.
   - Disabled: `opacity: var(--wlkr-disabled-opacity)`.
   - Hover: put it inside `@media (hover: hover) and (pointer: fine)`.
   - Reduced motion: turn off transitions and transforms.
5. Text inherits the page font (`font-family: inherit`).
6. Make wrong use a type error where you can. For example, Button requires `aria-label` when its size is an icon size.
7. In the meta file:
   - Set `system: true`.
   - List `https://ui.wlkr.si/r/theme.json` in `registryDependencies`.
   - Write examples, one per variant, size and state, each with a sentence on when to use it.
8. Give it a board on /system: `components/system-boards/<slug>.tsx`, a default export showing every variant and size with its states in rows of `<div className="sys-board-row"><code>label</code><div>…</div></div>`. `pnpm registry:build` picks it up; never edit the System page itself for this.

## What the build enforces

`pnpm lint` runs `scripts/tokens-lint.mjs` on every component marked `system: true` and fails on any of these:

- Raw colours (hex, `rgb()`, `hsl()`, `oklch()`).
- Non-WLKR variables (`var(--foreground)`).
- Palette primitives, where a role should be used instead.
- Token fallbacks.
- Raw durations and easing.
- Pixel values over 2px.
- Font sizes that don't come from a token.
- Stroke widths that don't come from a token or a component knob.
- `@media` screen widths other than the layout breaks.
- A meta file missing the theme dependency or examples.

## Reviewing a new component

Compare it with `/system`, not with another library. Its sizes must sit on the control scale, its colours must be roles, and it must look at home beside Button on the board, in both light and dark. Other libraries are a sanity check on proportions, never the target.

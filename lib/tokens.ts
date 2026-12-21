/** The WLKR design tokens: the single source for every colour, size, space, shadow and motion value.
 *
 *  Two layers:
 *  - Primitives are raw values with no meaning (`gray-600` is #696969). Components never use them directly.
 *  - Semantic tokens name a role (`content-secondary`) and point at a primitive per theme.
 *
 *  `scripts/tokens-build.mjs` turns this file into `registry/wlkr/tokens.css` (used by the site) and the `theme`
 *  registry item (installed into other projects). The /system page renders it. Change values here, nowhere else. */

export type Themed = { light: string; dark: string }
export type Token = { name: string; value: string | Themed; coarse?: string; role?: string }
export type Ramp = { name: string; steps: [step: string, hex: string][] }

/* ---------- Primitives ---------- */

export const ramps: Ramp[] = [
  { name: "gray", steps: [
    ["0", "#ffffff"], ["25", "#f7f7f7"], ["50", "#fafafa"], ["100", "#f3f3f3"], ["150", "#ebebeb"], ["200", "#dedede"], ["300", "#c4c4c4"],
    ["400", "#a0a0a0"], ["500", "#8a8a8a"], ["550", "#757575"], ["600", "#696969"], ["700", "#4d4d4d"], ["800", "#343434"], ["850", "#262626"],
    ["900", "#191919"], ["925", "#141414"], ["950", "#0a0a0a"], ["1000", "#010101"],
  ] },
  { name: "green", steps: [
    ["50", "#ecfdf3"], ["100", "#d1fadf"], ["200", "#a6f4c5"], ["300", "#83dba7"], ["400", "#33f282"], ["500", "#12c464"],
    ["600", "#0a9e4e"], ["700", "#087d3d"], ["800", "#075e2f"], ["900", "#053f20"],
  ] },
  { name: "red", steps: [
    ["50", "#fef3f2"], ["100", "#fee4e2"], ["200", "#fecdca"], ["300", "#ff938a"], ["400", "#f97066"], ["500", "#f04438"],
    ["600", "#d92d20"], ["700", "#b42318"], ["800", "#912018"], ["900", "#7a271a"],
  ] },
  { name: "amber", steps: [
    ["50", "#fffaeb"], ["100", "#fef0c7"], ["200", "#fedf89"], ["300", "#fec84b"], ["400", "#fdb022"], ["500", "#f79009"],
    ["600", "#dc6803"], ["700", "#b54708"], ["800", "#93370d"], ["900", "#7a2e0e"],
  ] },
]

/** The moving rim on glow buttons and other once-per-screen accents. */
export const spectrum = "linear-gradient(90deg,#ff6d1b,#ffee55,#5bff89,#4d8aff,#6b5fff,#ff64f9,#ff6565,#ff6d1b)"

const c = (ramp: string, step: string) => `var(--wlkr-${ramp}-${step})`
const mix = (token: string, percent: number) => `color-mix(in srgb, var(--wlkr-${token}) ${percent}%, transparent)`

export type Group = { id: string; title: string; description: string; tokens: Token[] }

/* ---------- Semantic colour ---------- */

export const colour: Group[] = [
  { id: "surface", title: "Surface", description: "What things sit on. Pick by depth, never by colour.", tokens: [
    { name: "surface-page", value: { light: c("gray", "0"), dark: c("gray", "1000") }, role: "The page canvas." },
    { name: "surface-sunken", value: { light: c("gray", "25"), dark: c("gray", "950") }, role: "Wells, code blocks and preview stages set into the page." },
    { name: "surface-raised", value: { light: c("gray", "25"), dark: c("gray", "925") }, role: "Cards and panels: a flat tint of the page. A panel reads by its surface alone, with no outline and no shadow." },
    { name: "surface-overlay", value: { light: c("gray", "150"), dark: c("gray", "850") }, role: "Menus, popovers and dialogs. A step further from the page than a panel, because the surface is all that separates them from what is underneath." },
    { name: "surface-scrim", value: { light: mix("gray-1000", 32), dark: mix("gray-1000", 64) }, role: "The veil over the page behind a dialog or a sheet." },
  ] },
  { id: "content", title: "Content", description: "Text and icons, by importance.", tokens: [
    { name: "content-primary", value: { light: c("gray", "1000"), dark: c("gray", "25") }, role: "Headings, body text, labels and icons." },
    { name: "content-secondary", value: { light: c("gray", "600"), dark: c("gray", "400") }, role: "Descriptions and supporting text." },
    { name: "content-tertiary", value: { light: c("gray", "550"), dark: c("gray", "500") }, role: "Placeholders, hints and the least important metadata." },
    { name: "content-inverse", value: { light: c("gray", "0"), dark: c("gray", "1000") }, role: "Text on a primary action fill." },
  ] },
  { id: "border", title: "Border", description: "Hairlines that separate and outline.", tokens: [
    { name: "border-subtle", value: { light: c("gray", "150"), dark: c("gray", "850") }, role: "Dividers inside a surface, where space alone is not enough." },
    { name: "border-default", value: { light: c("gray", "200"), dark: c("gray", "800") }, role: "The line under a field, and the edge of a floating panel." },
    { name: "border-strong", value: { light: c("gray", "300"), dark: c("gray", "700") }, role: "That line under the pointer." },
  ] },
  { id: "fill", title: "Fill", description: "Washes over any surface. They tint whatever is underneath, so they work on the page, a card or a menu alike.", tokens: [
    { name: "fill-subtle", value: mix("content-primary", 4), role: "The quietest wash, for resting toggles and striped rows." },
    { name: "fill-hover", value: mix("content-primary", 7), role: "Hover on ghost and outline controls, menu rows and list items." },
    { name: "fill-active", value: mix("content-primary", 11), role: "Pressed and selected rows." },
    { name: "fill-secondary", value: mix("content-primary", 6), role: "The soft fill of secondary actions and tracks. A wash, so it shows on the page and on a panel alike." },
  ] },
  { id: "action", title: "Action", description: "The one thing to do.", tokens: [
    { name: "action-primary", value: { light: c("gray", "1000"), dark: c("gray", "25") }, role: "Fill of the primary action." },
    { name: "action-primary-hover", value: { light: c("gray", "800"), dark: c("gray", "200") }, role: "Primary action under the pointer." },
    { name: "action-primary-ink", value: { light: c("gray", "0"), dark: c("gray", "1000") }, role: "Text and icons on the primary action." },
  ] },
  { id: "status", title: "Brand and status", description: "Meaningful colour. Use it for what it says, not for decoration.", tokens: [
    { name: "brand", value: c("green", "400"), role: "The WLKR green: selection, live dots, the one accent." },
    { name: "brand-ink", value: c("gray", "1000"), role: "Text on the brand green." },
    { name: "focus-ring", value: { light: c("green", "700"), dark: c("green", "400") }, role: "Keyboard focus outlines. Dark green in light mode to keep 3:1 contrast." },
    { name: "success", value: { light: c("green", "700"), dark: c("green", "400") }, role: "Saved, copied, passed." },
    { name: "danger", value: { light: c("red", "700"), dark: c("red", "300") }, role: "Delete, errors and invalid input." },
    { name: "danger-subtle", value: mix("danger", 12), role: "The soft red wash behind destructive actions." },
    { name: "danger-subtle-hover", value: mix("danger", 18), role: "That wash under the pointer." },
    { name: "warning", value: { light: c("amber", "700"), dark: c("amber", "300") }, role: "Needs attention, but nothing is broken." },
  ] },
]

/* ---------- Charts ---------- */

const themed = (name: string, light: string, dark: string, role: string): Token => ({ name, value: { light, dark }, role })

/** Series colours start from the Bach Bench lab hues, re-stepped per theme. The first six separate in every pair,
 *  including for red-green colour blindness, and all eight separate from their neighbours. Assign them in order. */
export const chartSeries: Token[] = [
  themed("chart-1", "#0c5dd6", "#5e9afd", "First series."),
  themed("chart-2", "#ef6734", "#fd6325", "Second series."),
  themed("chart-3", "#00a68f", "#16b687", "Third series."),
  themed("chart-4", "#932273", "#ae2d89", "Fourth series."),
  themed("chart-5", "#8c5500", "#8c5601", "Fifth series."),
  themed("chart-6", "#9183f9", "#514bd2", "Sixth series."),
  themed("chart-7", "#942346", "#d57d8f", "Seventh series. Label it directly as well."),
  themed("chart-8", "#469a35", "#287716", "Eighth series. Label it directly as well."),
]

export const chartColour: Group = { id: "chart", title: "Chart", description: "Data marks and the frame around them.", tokens: [
  ...chartSeries,
  { name: "chart-grid", value: "transparent", role: "Grid lines are not drawn: the marks and the tick values carry the scale. Kept so charts written against it still resolve." },
  { name: "chart-axis", value: "transparent", role: "Axis lines are not drawn. As chart-grid." },
  { name: "chart-axis-text", value: { light: c("gray", "600"), dark: c("gray", "400") }, role: "Tick values and axis titles." },
  { name: "chart-positive", value: { light: c("green", "700"), dark: c("green", "400") }, role: "A trend that is good news." },
  { name: "chart-negative", value: { light: c("red", "700"), dark: c("red", "300") }, role: "A trend that is bad news." },
] }

export const chartSize: Token[] = [
  { name: "chart-line-width", value: "1.75px", role: "Data lines." },
  { name: "chart-rule-width", value: "1px", role: "Grid lines, axis lines and ticks." },
  { name: "chart-ring-width", value: "2px", role: "The surface-coloured gap around points and between touching marks." },
  { name: "chart-point-size", value: "8px", role: "The diameter of a point on a line." },
  { name: "chart-bar-radius", value: "4px", role: "The rounded data end of a bar. The baseline end stays square." },
]

/* ---------- Layout ---------- */

export const layoutSize: Token[] = [
  { name: "layout-header-h", value: "56px", role: "The app header." },
  { name: "layout-rail-w", value: "56px", role: "The icon rail." },
  { name: "layout-sidebar-w", value: "192px", role: "The sidebar navigation." },
  { name: "layout-panel-w", value: "288px", role: "The side panel." },
  { name: "layout-form-w", value: "360px", role: "A single-column form standing on its own, such as sign-in." },
  { name: "layout-statusbar-h", value: "36px", role: "The status bar." },
  { name: "layout-gutter", value: "24px", role: "Padding around page content and between its blocks, on frames 1024px and wider (768px for the space between blocks)." },
  { name: "layout-gutter-sm", value: "16px", role: "The gutter on narrower frames." },
]

/** Screen widths, in pixels, at which a frame sheds a region: at this width and below, that region gives way.
 *  Media and container queries cannot read CSS variables, so components write the number; the token lint checks it. */
export const breakpoints = { panel: 1100, sidebar: 900, rail: 640 }

export const layout: Token[] = [
  ...layoutSize,
  { name: "layout-break-panel", value: `${breakpoints.panel}px`, role: "The side panel moves below the content." },
  { name: "layout-break-sidebar", value: `${breakpoints.sidebar}px`, role: "The sidebar goes into a drawer." },
  { name: "layout-break-rail", value: `${breakpoints.rail}px`, role: "The rail goes into the same drawer." },
]

/* ---------- Scales ---------- */

export const space: Token[] = [
  ["0.5", "2px"], ["1", "4px"], ["1.5", "6px"], ["2", "8px"], ["2.5", "10px"], ["3", "12px"], ["4", "16px"],
  ["5", "20px"], ["6", "24px"], ["8", "32px"], ["10", "40px"], ["12", "48px"], ["16", "64px"], ["20", "80px"],
].map(([step, value]) => ({ name: `space-${step.replace(".", "_")}`, value }))

export const radius: Token[] = [
  { name: "radius-xs", value: "2px", role: "Tags and tiny marks." },
  { name: "radius-sm", value: "3px", role: "Extra small controls." },
  { name: "radius-md", value: "4px", role: "Every control: buttons, inputs, selects, tabs." },
  { name: "radius-lg", value: "6px", role: "Menus, popovers, tooltips and dialogs." },
  { name: "radius-xl", value: "8px", role: "Cards, panels and preview frames." },
  { name: "radius-full", value: "999px", role: "Pills, chips, avatars and round icon buttons." },
]

export const type: Token[] = [
  { name: "text-2xs", value: "12px", role: "The same as text-xs: nothing is set smaller than 12px. Kept so components written against it still resolve." },
  { name: "text-xs", value: "12px", role: "The smallest text: badges, eyebrows, captions, axis ticks and extra small controls." },
  { name: "text-sm", value: "13px", role: "Compact UI only: small controls, sidebar and contents links." },
  { name: "text-md", value: "14px", role: "Default text: controls, labels, descriptions, table cells and menus." },
  { name: "text-lg", value: "16px", role: "Card and panel titles, intros and reading text." },
  { name: "text-xl", value: "18px", role: "Dialog, sheet and empty state titles, and large intros." },
  { name: "text-2xl", value: "24px", role: "Section headings." },
  { name: "text-3xl", value: "30px", role: "Page titles on docs pages and large figures." },
  { name: "text-4xl", value: "48px", role: "Page titles." },
  { name: "text-5xl", value: "64px", role: "Display." },
  { name: "weight-regular", value: "400" },
  { name: "weight-medium", value: "500", role: "Controls and labels." },
  { name: "weight-semibold", value: "600", role: "Headings." },
  { name: "font-mono", value: "ui-monospace, SFMono-Regular, Menlo, monospace", role: "Code, ids, axis ticks and small readouts. Headline figures use the page font with tabular figures." },
]

/** One scale shared by every control (button, input, select, segmented, chip, combobox) so they line up. */
export const control: Token[] = [
  { name: "control-h-xs", value: "24px" }, { name: "control-h-sm", value: "28px" }, { name: "control-h-md", value: "32px" }, { name: "control-h-lg", value: "36px" },
  { name: "control-px-xs", value: "8px" }, { name: "control-px-sm", value: "10px" }, { name: "control-px-md", value: "12px" }, { name: "control-px-lg", value: "12px" },
  { name: "control-text-xs", value: "12px" }, { name: "control-text-sm", value: "13px" }, { name: "control-text-md", value: "14px" }, { name: "control-text-lg", value: "14px" },
  { name: "control-icon-xs", value: "12px" }, { name: "control-icon-sm", value: "14px" }, { name: "control-icon-md", value: "16px" }, { name: "control-icon-lg", value: "16px" },
  { name: "control-gap-xs", value: "4px" }, { name: "control-gap-sm", value: "5px" }, { name: "control-gap-md", value: "6px" }, { name: "control-gap-lg", value: "8px" },
  ...["xs", "sm", "md", "lg"].map(size => ({ name: `control-field-text-${size}`, value: `var(--wlkr-control-text-${size})`, coarse: "var(--wlkr-text-lg)", role: "Text in a field someone types in, and in a native select. 16px on touch screens, or iOS zooms the page." })),
  { name: "control-hit", value: "44px", role: "How far the hit area of an icon-only control reaches towards a finger on touch screens." },
  { name: "control-border", value: "1px", role: "Hairline width on every outlined control and surface." },
  { name: "focus-width", value: "2px" }, { name: "focus-offset", value: "2px" },
  { name: "press-scale", value: ".97", role: "How far a control shrinks while pressed." },
  { name: "disabled-opacity", value: ".5" },
]

export const elevation: Token[] = [
  { name: "shadow-raised", value: "none", role: "Nothing at rest casts a shadow. Kept so components written against it still resolve." },
  { name: "shadow-overlay", value: "none", role: "Nothing casts a shadow, floating or not. Kept so components written against it still resolve." },
  { name: "shadow-dialog", value: "none", role: "As shadow-overlay." },
  { name: "z-raised", value: "10" }, { name: "z-sticky", value: "20" }, { name: "z-overlay", value: "30" }, { name: "z-modal", value: "40" }, { name: "z-toast", value: "50" },
]

export const motion: Token[] = [
  { name: "duration-instant", value: "90ms", role: "Colour changes and stepped ticks." },
  { name: "duration-fast", value: "120ms", role: "Hover, press and focus." },
  { name: "duration-base", value: "180ms", role: "Menus, popovers, dialogs, sheets and small reveals." },
  { name: "duration-slow", value: "260ms", role: "Panels and the leading edge of liquid motion." },
  { name: "duration-slower", value: "460ms", role: "The trailing edge of liquid motion." },
  { name: "ease-out", value: "cubic-bezier(.23, 1, .32, 1)", role: "Things arriving or responding: the default." },
  { name: "ease-in-out", value: "cubic-bezier(.5, 0, .2, 1)", role: "Things moving from one place to another." },
  { name: "ease-spring", value: "cubic-bezier(.3, 1.3, .5, 1)", role: "A small overshoot, for playful snaps." },
]

/** Everything with a single value, for the generator. */
export const flat: Token[] = [
  ...space, ...radius, ...type, ...control, ...elevation, ...motion, ...chartSize, ...layout,
  { name: "spectrum", value: spectrum },
  { name: "color-scheme", value: { light: "light", dark: "dark" }, role: "The browser theme for native controls and pickers." },
]

/** shadcn/ui's own names, kept so stock shadcn components installed beside WLKR ones theme with them. */
export const shadcnAliases: Record<string, string> = {
  background: "surface-page", foreground: "content-primary",
  card: "surface-raised", "card-foreground": "content-primary",
  popover: "surface-overlay", "popover-foreground": "content-primary",
  primary: "action-primary", "primary-foreground": "action-primary-ink",
  secondary: "fill-secondary", "secondary-foreground": "content-primary",
  muted: "fill-secondary", "muted-foreground": "content-secondary",
  accent: "fill-secondary", "accent-foreground": "content-primary",
  destructive: "danger", border: "border-default", input: "border-default", ring: "focus-ring",
  brand: "brand", "brand-foreground": "brand-ink", success: "success", warning: "warning",
  "control-surface": "surface-sunken",
  "chart-1": "chart-1", "chart-2": "chart-2", "chart-3": "chart-3", "chart-4": "chart-4", "chart-5": "chart-5",
}

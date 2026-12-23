import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Cut glass",
  category: "effects",
  description: "Any shape in cut crystal. Light bends through it and lands on the page.",
  summary: "Any SVG shape as cut crystal, with real light bending through it into rainbows on the page. The light follows the mouse, in light and dark.",
  keywords: ["glass", "crystal", "prism", "light", "refraction", "caustics", "rainbow", "logo", "wordmark", "hero", "webgl"],
  since: "0.45.0",
  order: 5,
  usage: `import { CutGlass, wlkrSymbol } from "@/components/wlkr/cut-glass"

<CutGlass label="WLKR.SI" className="w-[min(72vw,960px)]" />

<CutGlass label="WLKR.SI" shape={wlkrSymbol} className="w-80" />

const leaf = {
  width: 40,
  height: 100,
  paths: ["M20 0C44 30 44 70 20 100C-4 70 -4 30 20 0Z"],
}

<CutGlass label="Leaf" shape={leaf} className="w-24" />

// Without React, save https://ui.wlkr.si/cut-glass.js with your site and use a plain element. It cuts the name, the symbol or an SVG inside it:
<script type="module" src="/cut-glass.js"></script>

<wlkr-glass label="WLKR.SI" shape="symbol" style="width: 20rem"></wlkr-glass>

<wlkr-glass label="Leaf" style="width: 6rem">
  <svg viewBox="0 0 40 100"><path d="M20 0C44 30 44 70 20 100C-4 70 -4 30 20 0Z"/></svg>
</wlkr-glass>`,
  api: [{
    props: [
      { name: "label", type: "string", description: "Required name for screen readers. Pass an empty string when the glass is only decoration." },
      { name: "shape", type: "GlassShape", default: "wlkrName", description: "What to cut: `width`, `height` and `paths`, taken from an SVG. Each path is one piece of glass with its own ridge. `wlkrName` and `wlkrSymbol` are included." },
      { name: "sun", type: "[x: number, y: number]", default: "[0.55, -0.62]", description: "Which way the light travels at rest: positive x to the right, negative y downwards. Longer means lower light and longer rainbows." },
      { name: "follow", type: "boolean", default: "true", description: "The light moves with the mouse and returns when it leaves the window." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the glass sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "className", type: "string", description: "Added to the root after its own classes, which win any conflict. Set the width here, which flex and grid parents need; the height follows the shape. Other div props pass through, except style." },
    ],
  }],
  examples: [
    { id: "name", title: "Name", description: "Use the WLKR.SI name once on a page, large, with nothing behind it.", stage: "fill" },
    { id: "symbol", title: "Symbol", description: "Use the W where the name would be too wide.", stage: "fill" },
    { id: "own-shape", title: "Your own shape", description: "Pass the paths of an SVG. Pointed shapes about three times as tall as they are wide make the best rainbows.", stage: "fill" },
    { id: "fixed-light", title: "Fixed light", description: "Turn off `follow` and set `sun` when the glass sits beside something people read.", stage: "fill" },
  ],
  notes: [
    "The glass is traced on the graphics card: light bends in, bounces inside, splits by colour and lands on the page. It draws while the light moves, sharpens when it stops, then uses nothing until something changes.",
    "It times itself once on each device and lowers its detail on slower graphics, so scrolling stays smooth.",
    "The cut scales to each shape. Points, stars, rings and slim letters look best. Deep inner corners, like the top of a heart, can show rough facets.",
    "Light spills past the box. Leave about one height of empty page around it, and put no text over the light.",
    "It reads `--wlkr-surface-page` to choose day or night, and is made for pages that are nearly white or nearly black.",
    "The flat shape shows until the light is ready, and stays when the browser has no WebGL 2 or JavaScript is off.",
    "Reduced motion and touch screens get a finished still.",
    "Large pictures and wallpapers come from the same light: run `pnpm glass --help` in the wlkr/ui repository.",
  ],
  related: ["dither-field", "dot-field", "pixel-object"],
  stage: "fill",
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  files: [
    { path: "registry/wlkr/cut-glass-light.ts", type: "registry:component", target: "components/wlkr/cut-glass-light.ts" },
    { path: "registry/wlkr/cut-glass-scene.ts", type: "registry:component", target: "components/wlkr/cut-glass-scene.ts" },
    { path: "registry/wlkr/cut-glass-shapes.ts", type: "registry:component", target: "components/wlkr/cut-glass-shapes.ts" },
  ],
  system: true,
}

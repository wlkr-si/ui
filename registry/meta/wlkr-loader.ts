import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "WLKR loader",
  category: "feedback",
  description: "The WLKR.SI symbol, its four slivers catching the light in turn.",
  summary: "A loading mark made from the four slivers of the WLKR.SI symbol, lit one after another in plain CSS.",
  keywords: ["loading", "logo", "loader", "symbol", "sliver", "light", "motion", "spinner"],
  since: "0.1.0",
  order: 20,
  usage: `import { WlkrLoader } from "@/components/wlkr/wlkr-loader"

<WlkrLoader label="Loading projects" />

// Inside something that already says it is loading:
<WlkrLoader size={20} decorative />`,
  examples: [
    { id: "default", title: "Default", description: "Use it while a whole page or panel loads." },
    { id: "sizes", title: "Sizes", description: "It takes the colour of the text around it and stays legible down to 16px." },
    { id: "beside-text", title: "Beside text", description: "Set `decorative` when the words next to it already say what is loading." },
  ],
  api: [{
    props: [
      { name: "size", type: "number", default: "48", description: "Square size in px." },
      { name: "duration", type: "number", default: "1600", description: "How long the light takes to cross and come back, in ms." },
      { name: "label", type: "string", default: `"Loading"`, description: "What assistive tech announces, once." },
      { name: "decorative", type: "boolean", default: "false", description: "Hides the mark from assistive tech when something else already announces loading." },
      { name: "paused", type: "boolean", default: "false", description: "Freezes the light where it is." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the loader sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"span\">", description: "Native span props and ref pass through, except `style` and `children`. `className` is added after the loader's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "The motion is CSS opacity and transform, so no JavaScript runs while it loops.",
    "Reduced motion shows the whole symbol, still.",
    "The symbol is the WLKR.SI brand mark. Use Pixel spinner on projects outside the studio.",
    "Before 0.39.0 this component turned the old Open Lens mark and had props for its liquid motion. Copies you already installed keep working; adding it again replaces them.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  related: ["pixel-spinner", "pixel-progress", "skeleton"],
  system: true,
}

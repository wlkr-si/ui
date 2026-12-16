import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Typography",
  category: "system",
  description: "The same type, scale, and spacing you see here. Opt-in styles for a shared visual language.",
  summary: "An opt-in stylesheet with the gallery's exact type scale and layout classes, bridged to semantic theme tokens.",
  keywords: ["typography", "layout", "styles", "font", "geist", "display", "spacing", "css", "type scale"],
  since: "0.1.0",
  order: 30,
  registry: false,
  install: "https://ui.wlkr.si/r/typography.json",
  source: "registry/wlkr/typography.css",
  origin: "WLKR style",
  usage: `// Use the stylesheet path printed by the CLI.
import "@/styles/wlkr-typography.css"

export function Foundations() {
  return (
    <div className="wlkr-typography wlkr-layout">
      <h1 className="wlkr-display">Well set.</h1>
      <p className="wlkr-intro-copy">A little space to think.</p>
    </div>
  )
}`,
  api: [{
    title: "Classes",
    columns: { name: "Class", type: "Kind" },
    props: [
      { name: "wlkr-typography", type: "class", description: "The app's Geist stack. Bridges legacy --paper, --ink and --line to background, foreground and border." },
      { name: "wlkr-layout", type: "class", description: "1512 px maximum, centred, 6.2% inline padding; 6% under 900 px." },
      { name: "wlkr-display", type: "class", description: "clamp(64px, 8.3vw, 124px), 0.96 line height, weight 620, −0.078em tracking; 68 px under 620 px." },
      { name: "wlkr-intro-copy", type: "class", description: "18 px / 1.6 in the supporting text colour; 16 px under 900 px." },
      { name: "wlkr-reading", type: "class", description: "15 px / 1.75, at most 70 characters wide; 1.125 times the size under 768 px. The Typeset variables change all three." },
      { name: "wlkr-prose", type: "class", description: "Long-form text with wlkr-reading: headings, lists, links, inline code, code blocks, quotes and tables, on shadcn's typeset rhythm. Blocks sit one flow apart, an h2 1.4 flows below the block before it, the block under any heading 1em, list items 0.5em apart and a rule 2.4 flows down; the first block adds no space. Tables scroll inside the column and long words break." },
      { name: "wlkr-caption", type: "class", description: "12 px / 1.65 in the supporting text colour." },
      { name: "wlkr-stack", type: "class", description: "A vertical flex stack with a 24 px gap." },
    ],
  }, {
    title: "Typeset variables",
    columns: { name: "Variable", type: "Default" },
    props: [
      { name: "--wlkr-typeset-body", type: "the app's Geist", description: "Font family of wlkr-typography text." },
      { name: "--wlkr-typeset-heading", type: "inherit", description: "Font family of headings inside wlkr-prose." },
      { name: "--wlkr-typeset-mono", type: "system monospace", description: "Font family of code inside wlkr-prose." },
      { name: "--wlkr-typeset-measure", type: "70ch", description: "Maximum line length of wlkr-reading." },
      { name: "--wlkr-typeset-size", type: "15px", description: "Text size of wlkr-reading, 1.125 times larger under 768 px; prose headings scale from it (1.75em, 1.25em, 1.125em)." },
      { name: "--wlkr-typeset-leading", type: "1.75", description: "Line height of wlkr-reading." },
      { name: "--wlkr-typeset-flow", type: "1.25em", description: "Space between blocks in wlkr-prose: paragraphs, lists, quotes, code and tables. Space above an h2 is 1.4 times it and above a rule 2.4 times; the space under a heading stays 1em." },
    ],
  }],
  notes: [
    "Tune the variables on a live article at /typeset; its Get Code gives the block to paste after this stylesheet. Unset, each keeps the value above.",
    "The CLI places the stylesheet under your source tree, usually src/styles/wlkr-typography.css. Import the path it prints.",
    "The font stays owned by your app. Load your licensed Geist first; the stylesheet reads it from your font variables.",
    "It does not reset body styles or replace theme tokens. Nothing changes until you add a class.",
    "Supporting text uses --muted-foreground. On older sites, move text uses of --muted to it, since --muted is a surface.",
  ],
  related: ["theme", "page-intro", "picker"],
}

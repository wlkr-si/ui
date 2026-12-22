import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Site footer",
  category: "navigation",
  description: "The WLKR.SI signature at the end of a page, with one quiet line under it.",
  summary: "A site footer for WLKR.SI projects: the wordmark, the year and a few links, with a one-time reveal as it scrolls into view.",
  keywords: ["footer", "wordmark", "logo", "signature", "colophon", "copyright", "brand", "wlkr.si"],
  since: "0.38.0",
  usage: `import { SiteFooter } from "@/components/wlkr/site-footer"

<SiteFooter links={[{ label: "GitHub", href: "https://github.com/wlkr-si/moo" }]} />

// Without React, use the same footer as a plain element:
<script type="module" src="https://ui.wlkr.si/site-footer.js"></script>
<wlkr-footer>
  <a href="https://github.com/wlkr-si/moo">GitHub</a>
</wlkr-footer>`,
  examples: [
    { id: "default", title: "Default", description: "Use it as the last thing on a WLKR.SI page. It links to the studio and its GitHub.", stage: "fill" },
    { id: "links", title: "Project links", description: "Pass the project's own links. Keep it to four or fewer; anything longer belongs in the navigation.", stage: "fill" },
  ],
  api: [{
    props: [
      { name: "links", type: "readonly { label: string; href: string }[]", default: "GitHub", description: "Links after the copyright. They wrap on narrow screens. Pass an empty list for none." },
      { name: "href", type: "string", default: "\"https://wlkr.si\"", description: "Where the wordmark goes." },
      { name: "year", type: "number", default: "this year", description: "The copyright year." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the footer sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "Native props and ref", type: "React.ComponentProps<\"footer\">", description: "Pass through to the footer, except `style` and `children`. `className` is added after the footer's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "The wordmark reveals from left to right once, when it first scrolls into view. It is already there if the page opens with it on screen, without JavaScript and under reduced motion.",
    "With a mouse over the wordmark, the full stop turns and goes green.",
    "The wordmark takes the page's ink, so it follows light and dark.",
    "The wordmark is the WLKR.SI brand mark. Use this footer on WLKR.SI projects only.",
    "The plain element reads `--wlkr-content-primary`, `--wlkr-content-secondary` and `--wlkr-brand` where a page has them, and otherwise follows the text colour.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  related: ["footer-controls", "theme-toggle", "text-link"],
  stage: "fill",
  system: true,
}

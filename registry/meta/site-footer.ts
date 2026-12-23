import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Site footer",
  category: "navigation",
  description: "The one footer every WLKR.SI page ends with: the wordmark, the year, GitHub and X.",
  summary: "The standard footer for WLKR.SI projects: the wordmark, the year, GitHub and X, with a one-time reveal as it scrolls into view.",
  keywords: ["footer", "wordmark", "logo", "signature", "colophon", "copyright", "brand", "wlkr.si"],
  since: "0.38.0",
  usage: `import { SiteFooter } from "@/components/wlkr/site-footer"

<main style={{ minHeight: "100svh" }}>…</main>
<SiteFooter github="https://github.com/wlkr-si/moo" />

// Without React, save https://ui.wlkr.si/site-footer.js with your site and use the same footer as a plain element:
<script type="module" src="/site-footer.js"></script>
<wlkr-footer github="https://github.com/wlkr-si/moo"></wlkr-footer>`,
  examples: [
    { id: "default", title: "Default", description: "Use it as the last thing on every WLKR.SI page. GitHub goes to the studio.", stage: "fill" },
    { id: "project", title: "Project", description: "Pass the project's repository when it is public. Nothing else changes from site to site.", stage: "fill" },
  ],
  api: [{
    props: [
      { name: "github", type: "string", default: "\"https://github.com/wlkr-si\"", description: "Where GitHub goes: the project's repository when it is public, otherwise the studio." },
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
    "It always sits below the first screen, so nobody lands on it. The page or app fills the window and the footer waits under it.",
    "The plain element does this itself: whatever comes right before it is at least one screen tall. In React, give that element `min-height: 100svh`.",
    "It takes no other links. Docs, privacy and support belong in the page or its navigation.",
    "`--wlkr-footer-above` and `--wlkr-footer-below` set the space around it when a page needs something else.",
    "The plain element makes no outside requests and works under a strict content security policy.",
    "The plain element reads `--wlkr-content-primary`, `--wlkr-content-secondary` and `--wlkr-brand` where a page has them, and otherwise follows the text colour.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  related: ["footer-controls", "theme-toggle", "text-link"],
  stage: "fill",
  system: true,
}

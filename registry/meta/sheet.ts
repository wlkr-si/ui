import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Sheet",
  category: "basics",
  order: 23,
  description: "A modal panel that slides in from any edge. Navigation on a phone, filters and details.",
  summary: "An accessible modal drawer that slides from any of four edges with a title, scrolling body, footer, edge-to-edge rows and trapped focus.",
  keywords: ["sheet", "drawer", "overlay", "sidebar", "mobile", "navigation"],
  since: "0.29.0",
  usage: `import { Button } from "@/components/wlkr/button"
import { Sheet } from "@/components/wlkr/sheet"

<Sheet side="left" title="Menu" trigger={<Button variant="secondary">Menu</Button>}>
  Navigation
</Sheet>`,
  examples: [
    { id: "default", title: "Default", description: "Slides from the right, for details and settings beside the page." },
    { id: "sides", title: "Sides", description: "Any of the four edges. Left and right are 320px wide; top and bottom are as tall as their content, up to 85% of the screen." },
    { id: "navigation", title: "Navigation", description: "A phone menu: rows run edge to edge with `flush`, and `SheetClose` closes the sheet when a link is followed." },
    { id: "form", title: "Form", description: "Fields in the body with actions pinned to the end." },
    { id: "scrolling", title: "Long content", description: "The body scrolls while the title and actions stay in place." },
    { id: "controlled", title: "Controlled", description: "Leave out `trigger`, drive `open` yourself and hide the title when the content speaks for itself." },
  ],
  api: [
    { title: "Sheet", props: [
      { name: "title", type: "ReactNode", description: "Required. Names the sheet." },
      { name: "hideTitle", type: "boolean", default: "false", description: "Hides the title visually. It is still announced." },
      { name: "trigger", type: "ReactElement", description: "The single element that opens it. Leave it out to control `open` yourself." },
      { name: "side", type: "\"left\" | \"right\" | \"top\" | \"bottom\"", default: "\"right\"", description: "The edge it slides from." },
      { name: "description", type: "ReactNode", description: "A sentence under the title, announced with it." },
      { name: "children", type: "ReactNode", description: "The scrolling body." },
      { name: "flush", type: "boolean", default: "false", description: "Removes the body padding, for rows that bring their own." },
      { name: "footer", type: "ReactNode", description: "Actions pinned to the end." },
      { name: "open", type: "boolean", description: "Controlled state." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Open on first render." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when the sheet opens or closes." },
      { name: "closeLabel", type: "string", default: "\"Close\"", description: "Accessible name of the close button." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the panel sits: its width beside the edge, and margins. Nothing that changes its look." },
      { name: "Native props and ref", type: "Radix Dialog.Content props", description: "Pass through to the panel, except `style`. `className` is added after the panel's own classes, which win any conflict." },
    ] },
    { title: "SheetClose", props: [
      { name: "asChild", type: "boolean", default: "false", description: "Gives the single child, such as a link, the job of closing the sheet." },
    ] },
  ],
  notes: [
    "Opening moves focus to the first link or field, Tab stays inside and the page behind cannot be scrolled or clicked.",
    "Escape, the close button and a press outside close it, and focus returns to the trigger. A menu open inside closes first.",
    "On a phone a side sheet always leaves a strip of the page to press, and it keeps clear of the notch and home bar.",
    "It layers above fixed headers, and tooltips and popovers opened inside it appear on top. It appears at once under reduced motion.",
  ],
  related: ["dialog", "popover", "button"],
  dependencies: ["radix-ui", "lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/button.json"],
  system: true,
}

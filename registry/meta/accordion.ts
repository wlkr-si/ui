import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Accordion",
  category: "basics",
  description: "Stack sections that open in place, so a long page stays short until someone asks for more.",
  summary: "Stacked disclosure rows with animated height, single or multiple open sections and full keyboard movement.",
  keywords: ["accordion", "disclosure", "collapse", "expand", "faq", "details"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Accordion, AccordionItem } from "@/components/wlkr/accordion"

<Accordion defaultValue="billing">
  <AccordionItem value="billing" title="Billing">Invoices are sent on the first of each month.</AccordionItem>
  <AccordionItem value="members" title="Members">Admins can invite people from workspace settings.</AccordionItem>
</Accordion>`,
  examples: [
    { id: "single", title: "Single", description: "Use the default when only one section should be open at a time." },
    { id: "multiple", title: "Multiple", description: "Let several sections stay open when people compare their contents." },
    { id: "contained", title: "Contained", description: "Use the contained variant when the accordion stands alone on the page." },
    { id: "controlled", title: "Controlled", description: "Hold the open section in state when something else on the page needs to know it." },
  ],
  api: [
    { title: "Accordion", props: [
      { name: "type", type: '"single" | "multiple"', default: '"single"', description: "Whether one section or several can be open." },
      { name: "defaultValue", type: "string | string[]", description: "Sections open at first. A string for single, an array for multiple." },
      { name: "value", type: "string | string[]", description: "The open sections when controlled. An empty string closes a single accordion." },
      { name: "onValueChange", type: "(value: string | string[]) => void", description: "Called with the new open value, matching the shape of the type." },
      { name: "collapsible", type: "boolean", default: "true", description: "Lets the open section of a single accordion be closed again." },
      { name: "variant", type: '"plain" | "contained"', default: '"plain"', description: "Contained sits the rows on a raised surface." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the accordion sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"div">', description: "Other div props pass through to the root, except `style`. `className` is added after the component's own classes, which win any conflict." },
    ] },
    { title: "AccordionItem", props: [
      { name: "value", type: "string", description: "Identifies the section within its accordion." },
      { name: "title", type: "ReactNode", description: "The header text." },
      { name: "meta", type: "ReactNode", description: "A short detail shown before the chevron, such as a count." },
      { name: "disabled", type: "boolean", description: "Stops the section from being opened or closed." },
      { name: "headingLevel", type: "2 | 3 | 4 | 5 | 6", default: "3", description: "The heading element that wraps the header button." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the section sits." },
      { name: "...props", type: 'React.ComponentProps<"div">', description: "Other div props pass through to the section, except `style`. `className` is added after the component's own classes." },
    ] },
  ],
  notes: [
    "Arrow keys move between headers and wrap at the ends. Home and End jump to the first and last header.",
    "Closed panels are inert, so their content is skipped by the keyboard and by screen readers.",
    "Height and chevron changes are immediate under reduced motion.",
  ],
  related: ["tabs","card","checklist","separator","action-list"],
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Dialog",
  category: "basics",
  order: 20,
  description: "A modal window for one task or decision. Focus stays inside until it closes.",
  summary: "An accessible modal dialog with a title, description, scrolling body, action footer, three widths and controlled or uncontrolled state.",
  keywords: ["dialog", "modal", "overlay", "confirm", "window"],
  since: "0.29.0",
  usage: `import { Button } from "@/components/wlkr/button"
import { Dialog, DialogClose } from "@/components/wlkr/dialog"

<Dialog
  trigger={<Button variant="secondary">Rename</Button>}
  title="Rename file"
  footer={<>
    <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
    <DialogClose asChild><Button>Save</Button></DialogClose>
  </>}
/>`,
  examples: [
    { id: "default", title: "Default", description: "A title, a description and two actions, for a decision that needs an answer before anything else happens." },
    { id: "form", title: "Form", description: "Put a short form in the body. Opening lands on the first field." },
    { id: "destructive", title: "Destructive", description: "Confirm a loss with a destructive button. Cancel comes first, so Enter on opening keeps the project." },
    { id: "sizes", title: "Sizes", description: "`sm`, `default` and `lg` are 360, 480 and 640px wide, and all shrink to fit a phone." },
    { id: "scrolling", title: "Long content", description: "The body scrolls while the title and actions stay in place." },
    { id: "controlled", title: "Controlled", description: "Leave out `trigger` and drive `open` yourself. Focus returns to whatever had it before." },
  ],
  api: [
    { title: "Dialog", props: [
      { name: "title", type: "ReactNode", description: "Required. Names the dialog." },
      { name: "trigger", type: "ReactElement", description: "The single element that opens it. Leave it out to control `open` yourself." },
      { name: "description", type: "ReactNode", description: "A sentence under the title, announced with it." },
      { name: "children", type: "ReactNode", description: "The scrolling body." },
      { name: "footer", type: "ReactNode", description: "Actions aligned to the end." },
      { name: "size", type: "\"sm\" | \"default\" | \"lg\"", default: "\"default\"", description: "360, 480 or 640px wide." },
      { name: "open", type: "boolean", description: "Controlled state." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Open on first render." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when the dialog opens or closes." },
      { name: "closeLabel", type: "string", default: "\"Close\"", description: "Accessible name of the close button." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the panel sits: margins and width. Nothing that changes its look." },
      { name: "Native props and ref", type: "Radix Dialog.Content props", description: "Pass through to the panel, except `style`. `className` is added after the panel's own classes, which win any conflict." },
    ] },
    { title: "DialogClose", props: [
      { name: "asChild", type: "boolean", default: "false", description: "Gives the single child, usually a Button, the job of closing the dialog." },
    ] },
  ],
  notes: [
    "Opening moves focus to the first field or action, Tab stays inside and the page behind cannot be scrolled or clicked.",
    "Escape, the close button and a press outside close it, and focus returns to the trigger. A menu open inside closes first.",
    "It slides and fades in, and appears at once under reduced motion.",
  ],
  related: ["sheet", "popover", "button"],
  dependencies: ["radix-ui", "lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/button.json"],
  system: true,
}

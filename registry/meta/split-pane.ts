import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Split Pane",
  category: "navigation",
  description: "Two panels with a hairline divider you can drag or nudge from the keyboard.",
  summary: "A resizable two-panel layout, horizontal or vertical, with pointer, keyboard and double-click reset.",
  keywords: ["split", "pane", "resizable", "panels", "divider", "splitter", "layout"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { SplitPane } from "@/components/wlkr/split-pane"

<SplitPane
  defaultSize={32}
  min={20}
  max={60}
  label="Resize file list"
  first={<FileList />}
  second={<Preview />}
/>`,
  examples: [
    { id: "horizontal", title: "Horizontal", description: "Use side-by-side panels for a list beside its detail.", stage: "fill" },
    { id: "vertical", title: "Vertical", description: "Stack the panels when the second one is a log or console under the main work.", stage: "fill" },
    { id: "limits", title: "Limits", description: "Set min and max so neither panel can be dragged too small to use.", stage: "fill" },
    { id: "nested", title: "Nested", description: "Place one split pane inside another for a three-panel workspace.", stage: "fill" },
  ],
  api: [{ props: [
    { name: "first", type: "React.ReactNode", description: "Content of the first panel, the one the divider sizes." },
    { name: "second", type: "React.ReactNode", description: "Content of the second panel, which takes the remaining space." },
    { name: "direction", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Side-by-side panels, or one above the other." },
    { name: "defaultSize", type: "number", default: "50", description: "Starting size of the first panel in percent. Double-click the divider to return to it." },
    { name: "min", type: "number", default: "20", description: "Smallest size of the first panel in percent." },
    { name: "max", type: "number", default: "80", description: "Largest size of the first panel in percent." },
    { name: "label", type: "string", default: '"Resize panels"', description: "Accessible name of the divider." },
    { name: "framed", type: "boolean", description: "Wraps the panes in the raised surface with a hairline border." },
    { name: "onSizeChange", type: "(size: number) => void", description: "Called with the new percent whenever the first panel is resized." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the panes sit: margins, width, flex and grid placement. Nothing that changes their look." },
    { name: "...props", type: 'React.ComponentProps<"div">', description: "Native div props pass through to the root, except `style`. `className` is added after the pane's own classes, which win any conflict." },
  ] }],
  notes: [
    "The divider is a focusable separator. Arrow keys resize by 2 percent, or 10 with Shift; Home and End jump to the limits.",
    "Double-click the divider to reset to the default size.",
    "The pane fills its container, so give the parent a height, especially for the vertical direction.",
    "Horizontal dragging and arrow keys mirror in right-to-left layouts.",
  ],
  related: ["tabs", "card"],
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Checklist",
  category: "data",
  description: "Show setup tasks and how many are complete.",
  summary: "A list of completed and outstanding tasks with a progress bar, checkbox rows and optional links or actions.",
  keywords: ["checklist", "tasks", "onboarding", "setup", "progress"],
  since: "0.29.0",
  system: true,
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/progress.json"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  usage: `import { Checklist } from "@/components/wlkr/checklist"

<Checklist progressLabel="Setup tasks" items={[
  { id: "profile", label: "Create your profile", done: true },
  { id: "project", label: "Create your first project", done: false, href: "/projects/new" },
]} />`,
  examples: [
    { id: "checkboxes", title: "Checkboxes", description: "Let readers check off tasks directly when completion is a manual decision." },
    { id: "links-and-buttons", title: "Links and buttons", description: "Link to the next screen or run an action when the task itself determines completion." },
  ],
  api: [
    { title: "Checklist", props: [
      { name: "items", type: "readonly ChecklistItem[]", description: "Tasks in display order. The progress bar counts the rows marked done." },
      { name: "progressLabel", type: "string", default: '"Tasks complete"', description: "Accessible name of the progress bar." },
      { name: "emptyText", type: "string", default: '"No tasks"', description: "Shown when there are no items." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the checklist sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through, except `style` and `children`. `className` is added after the checklist's own classes, which win any conflict." },
    ] },
    { title: "ChecklistItem", props: [
      { name: "id", type: "string", description: "A stable key for the task." },
      { name: "label", type: "string", description: "The visible task name." },
      { name: "done", type: "boolean", description: "The task's current completion state." },
      { name: "href", type: "string", description: "Renders the row as a link." },
      { name: "onClick", type: "() => void", description: "Renders the row as a button and runs this action when pressed." },
      { name: "onCheckedChange", type: "(done: boolean) => void", description: "Renders a native checkbox and reports its requested state." },
    ] },
  ],
  notes: [
    "Each row can be static, a checkbox, a link or a button. The caller owns completion state. An empty list shows `emptyText` and no progress bar.",
    "Inside a Card the rows' padding hangs outside the card's edge, so the marks line up with the heading.",
  ],
  related: ["progress", "card", "steps"],
}

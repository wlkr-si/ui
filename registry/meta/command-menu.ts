import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Command menu",
  category: "navigation",
  description: "Find a command and run it, from a dialog or a search field.",
  summary: "A command palette as a native modal dialog or an inline search field, with ranked search, grouped commands, a keyboard shortcut and combobox ARIA.",
  keywords: ["command", "palette", "cmdk", "search", "launcher", "spotlight", "dialog", "combobox"],
  since: "0.24.0",
  usage: `import { CommandMenu } from "@/components/wlkr/command-menu"

const items = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N", onSelect: () => createProject() },
  { id: "deploy", label: "Deploy", group: "Projects", keywords: ["ship"], onSelect: () => deploy() },
  { id: "theme", label: "Toggle theme", group: "System", onSelect: () => toggleTheme() },
]

// Opens on Cmd/Ctrl+K by default.
<CommandMenu items={items} />

// A search field for a header. Cmd/Ctrl+K focuses it.
<CommandMenu variant="inline" items={items} placeholder="Search workspace…" />

// Controlled, with its own trigger and no global shortcut.
<CommandMenu items={items} open={open} onOpenChange={setOpen} hotkey={false} />`,
  examples: [
    { id: "dialog", title: "Dialog", description: "A modal palette opened by your own button or by the keyboard shortcut. Use it when commands are an extra, not part of the screen." },
    { id: "inline", title: "Inline search field", description: "`variant=\"inline\"` puts a search field on the page with its keyboard hint; results open underneath. This one uses ⌘J, because ⌘K already filters this site." },
    { id: "sizes", title: "Sizes", description: "`xs`, `sm`, `default` and `lg` are 24, 28, 32 and 36px tall. The result rows follow the same height." },
    { id: "header", title: "In a header", description: "Use the small field between a title and header actions. It shrinks with the space it has.", stage: "fill" },
  ],
  api: [{
    props: [
      { name: "items", type: "CommandMenuItem[]", description: "Commands in display order, each with `id`, `label` and optional `group`, `shortcut`, `keywords` and `onSelect`. Items sharing a group sit under one heading. While searching, groups are ordered by their best match." },
      { name: "variant", type: `"dialog" | "inline"`, default: `"dialog"`, description: "A modal palette, or a search field that opens its results underneath." },
      { name: "size", type: `"xs" | "sm" | "default" | "lg"`, default: `"default"`, description: "Field and row height on the shared 24, 28, 32 and 36px control scale." },
      { name: "open", type: "boolean", description: "Controlled open state. For the inline field this is whether the results show." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when the dialog or results open or close." },
      { name: "placeholder", type: "string", default: `"Type a command"`, description: "Placeholder in the search input." },
      { name: "hotkey", type: "string | false", default: `"k"`, description: "Letter that opens the menu, or focuses the inline field, with Cmd or Ctrl. The inline field shows it as a hint. Pass false to turn it off." },
      { name: "label", type: "string", default: `"Command menu"`, description: "Accessible name for the dialog or field, and the list." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the dialog or the inline field sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "className", type: "string", description: "Added to the dialog, or to the inline field's wrapper, after its own classes, which win any conflict." },
    ],
  }],
  notes: [
    "The dialog is a native one opened with showModal, so focus stays inside and Escape closes it.",
    "The inline field opens its results on focus and typing. Escape closes them, a second Escape clears the query, and clicking or tabbing away closes them.",
    "The keyboard hint hides while there is a query, and on touch screens.",
    "Up and Down wrap around the list, Home and End jump to the ends, and Enter runs the active command and closes the menu.",
    "Search matches every word against labels, keywords or group names, ignoring case and accents. If nothing matches, it tries letters in order, so \"dpl\" finds \"Deploy\".",
    "Reduced motion opens it instantly.",
    "Only one menu should own a given hotkey on a page; pass hotkey={false} when something else already uses it. A combination another handler has already taken is left alone.",
  ],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/shortcut.json"],
  files: [{ path: "registry/wlkr/match-choices.ts", type: "registry:component", target: "components/wlkr/match-choices.ts" }],
  system: true,
  related: ["shortcut", "dock", "filter-list"],
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Picker",
  category: "inputs",
  description: "A setting that shows its value and opens a list of choices. Rest on a choice to see it before you pick it.",
  summary: "A labelled field showing its current value that opens a grouped radio list, with an optional live preview while the pointer or arrow keys rest on a choice.",
  keywords: ["picker", "select", "dropdown", "settings", "font picker", "radio", "preview", "customizer", "rail"],
  since: "0.32.0",
  usage: `import { Picker } from "@/components/wlkr/picker"

const [size, setSize] = React.useState("15")

<Picker
  label="Size"
  value={size}
  onValueChange={setSize}
  options={[
    { value: "14", label: "14px" },
    { value: "15", label: "15px" },
    { value: "16", label: "16px" },
  ]}
/>`,
  examples: [
    { id: "default", title: "Default", description: "Use it for a setting with a handful of named values, where the value matters more than the control." },
    { id: "groups", title: "Groups", description: "Name groups of options when the list mixes kinds, such as sans, serif and mono fonts." },
    { id: "preview", title: "Live preview", description: "Pass `onPreview` to show a choice while the pointer or the arrow keys rest on it. Closing the list without picking reverts it." },
    { id: "adornment", title: "Adornment", description: "Put an icon or a short glyph at the end of the field, such as the chosen font's \"Aa\"." },
    { id: "disabled", title: "Disabled", description: "Disable the field while its setting is read-only, or a single option that does not apply." },
  ],
  api: [{
    props: [
      { name: "label", type: "string", description: "Visible name of the setting, shown above the value, and the list's accessible name." },
      { name: "options", type: "(PickerOption | PickerGroup)[]", description: "Options are { value, label, hint?, disabled? }. A group is { label, options }." },
      { name: "value", type: "string", description: "The chosen value." },
      { name: "onValueChange", type: "(value: string) => void", description: "Called when a choice is picked." },
      { name: "onPreview", type: "(value: string | null) => void", description: "Called with a value once the pointer or the arrow keys rest on it, and with null when the list closes or the pointer leaves it." },
      { name: "display", type: "React.ReactNode", description: "Shown in the field instead of the chosen option's label." },
      { name: "adornment", type: "React.ReactNode", description: "An icon or glyph at the end of the field." },
      { name: "side", type: "\"top\" | \"right\" | \"bottom\" | \"left\"", default: "\"bottom\"", description: "Where the list opens. It flips when there is no room." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", default: "\"start\"", description: "How the list lines up with the field." },
      { name: "sideOffset", type: "number", default: "6", description: "Pixels between the field and the list." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the field sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "Native props and ref", type: "React.ComponentProps<\"button\">", description: "Pass through to the field's button, except `style`. `className` is added after the field's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "The list is a menu of radio items: arrow keys move, Home and End jump, typing a letter finds an option, Enter or Space picks and Escape closes.",
    "It opens on the current choice. Preview waits for the pointer to settle, so sweeping across the list does not flash every option.",
    "The field is its words: no outline and no box, a wash under the pointer and a stronger one while open.",
    "Reduced motion keeps the fade and drops the movement.",
  ],
  dependencies: ["radix-ui", "lucide-react", "@stylexjs/stylex"],
  related: ["select", "menu", "segmented"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Shortcut",
  category: "actions",
  description: "A hint and a hotkey in one. Keycaps press with the real keys and run your action when the combination lands.",
  summary: "Platform-aware keycaps that press with the real keys and run a handler when the combination lands.",
  keywords: ["keyboard", "shortcut", "hotkey", "kbd", "keys", "command"],
  since: "0.22.0",
  order: 40,
  usage: `import { Shortcut } from "@/components/wlkr/shortcut"

<button type="button" onClick={openSearch}>
  Search
  <Shortcut keys="mod+k" onTrigger={openSearch} />
</button>

// Without onTrigger it is a live hint only.
<Shortcut keys="shift+?" size="sm" />`,
  examples: [
    { id: "default", title: "Default", description: "The 20px keycaps. Place them beside the action they stand for." },
    { id: "sm", title: "Small", description: "The 16px keycaps, for inside buttons, menu rows and small fields." },
    { id: "combinations", title: "Combinations", description: "Join keys with `+`. Symbols follow the platform, and `mod` is ⌘ on Apple devices and Ctrl elsewhere." },
    { id: "trigger", title: "With an action", description: "Give `onTrigger` and the combination runs it. The caps turn brand green when it lands. Try ⌘ or Ctrl with Enter." },
    { id: "disabled", title: "Disabled", description: "Pass `disabled` with the control it belongs to, so the caps stop listening." },
  ],
  api: [{
    props: [
      { name: "keys", type: "string", description: "A combination such as \"mod+k\", \"shift+?\" or \"escape\". Mod is ⌘ on Apple platforms and Ctrl elsewhere. Up to eight keys." },
      { name: "onTrigger", type: "(event: KeyboardEvent) => void", description: "When set, listens on window and runs each time the combination lands." },
      { name: "preventDefault", type: "boolean", default: "true with onTrigger", description: "Cancels the browser’s own action for the combination." },
      { name: "allowInInputs", type: "boolean", default: "false", description: "Also fire while typing in a field. Combinations with mod, ctrl or alt always fire." },
      { name: "disabled", type: "boolean", default: "false", description: "Stops listening and pressing." },
      { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "16 or 20px keycaps." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the shortcut sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"kbd\">", description: "Other kbd props pass through, except `style`. `className` is added after the shortcut's own classes, which win any conflict. `hidden` hides it." },
    ],
  }],
  notes: [
    "Both platforms' caps take the same room, so swapping them never moves anything. Set data-wlkr-platform to apple or other on the root element from a script in the head, and the right caps show from the first frame; without it, server HTML shows the non-Apple caps until hydration.",
    "Modifiers must match exactly. Key repeat and IME composition never trigger.",
    "Pressed state clears when ⌘ is released, on blur and on tab change. Other keys release after one second, because macOS sends no key-up while ⌘ is held.",
    "Symbol caps carry a hidden name, so ⌘K reads as “Command K”.",
    "The gallery’s own search hotkey uses this component.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
  related: ["hold-action", "filter-list"],
}

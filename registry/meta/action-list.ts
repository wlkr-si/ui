import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Action list",
  category: "actions",
  description: "Give related suggestions their own full-width buttons.",
  summary: "A short stack of outlined buttons, each with a leading icon and label.",
  keywords: ["action list", "suggestion", "assistant", "prompt", "button"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/button.json"],
  usage: `"use client"

import { Sparkles } from "lucide-react"
import { ActionList } from "@/components/wlkr/action-list"

export function Suggestions({ setDraft }: { setDraft: (value: string) => void }) {
  return <ActionList items={[
    {
      id: "summarize",
      icon: <Sparkles />,
      label: "Summarize this page",
      onSelect: () => setDraft("Summarize this page"),
    },
  ]} />
}`,
  examples: [
    { id: "suggestions", title: "Suggestions", description: "Put frequent prompts within reach and let the user edit the resulting draft." },
    { id: "disabled", title: "Disabled", description: "Disable a suggestion when it is temporarily unavailable." },
  ],
  api: [
    { title: "ActionList", props: [
      { name: "items", type: "readonly ActionListItem[]", description: "Actions in display order." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the list sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"ul\">", description: "Native list props pass through, except `style` and `children`. `className` is added after the list's own classes, which win any conflict." },
    ] },
    { title: "ActionListItem", props: [
      { name: "id", type: "string", description: "A stable key for the suggestion." },
      { name: "icon", type: "React.ReactNode", description: "The decorative leading icon." },
      { name: "label", type: "string", description: "Visible and accessible button text." },
      { name: "onSelect", type: "() => void", description: "Called when an enabled suggestion is pressed." },
      { name: "disabled", type: "boolean", description: "Disables the native button." },
    ] },
  ],
  notes: ["Buttons use the default control height and can grow to fit wrapped labels."],
  related: ["button", "card", "menu"],
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Feed",
  category: "data",
  description: "Show recent events with a person or icon and a relative timestamp.",
  summary: "An activity list with avatars, event icons, unread markers and machine-readable timestamps.",
  keywords: ["feed", "activity", "events", "timeline", "avatar", "unread"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: [
    "https://ui.wlkr.si/r/theme.json",
    "https://ui.wlkr.si/r/stylex.json",
    "https://ui.wlkr.si/r/avatar.json",
    "https://ui.wlkr.si/r/badge.json",
  ],
  usage: `import { Feed } from "@/components/wlkr/feed"

<Feed events={[
  {
    id: "project-created",
    avatar: { name: "Mina Chen" },
    text: "Mina Chen created a project",
    dateTime: "2026-12-03T15:28:00Z",
    relativeTime: "2 min ago",
    unread: true,
  },
]} />`,
  examples: [
    { id: "people", title: "People", description: "Include an avatar when the event is attributed to a person." },
    { id: "system-events", title: "System events", description: "Use an icon when the event is attributed to the workspace or a service." },
  ],
  api: [
    { title: "Feed", props: [
      { name: "events", type: "readonly FeedEvent[]", description: "Events in display order." },
      { name: "emptyText", type: "string", default: '"No activity yet"', description: "Shown when there are no events." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the feed sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"ul\">", description: "Native list props pass through to the root, except `style` and `children`. `className` is added after the feed's own classes, which win any conflict." },
    ] },
    { title: "FeedEvent", props: [
      { name: "id", type: "string", description: "A stable key for the event." },
      { name: "text", type: "React.ReactNode", description: "Visible event text. Include the actor when it matters." },
      { name: "avatar or icon", type: "Pick<AvatarProps, 'name' | 'src' | 'initials'> | React.ReactNode", description: "Provide either avatar data or a decorative icon." },
      { name: "dateTime", type: "string", description: "An ISO timestamp for the native time element." },
      { name: "relativeTime", type: "string", description: "The visible relative time, supplied by the caller." },
      { name: "unread", type: "boolean", description: "Adds a named unread dot." },
    ] },
  ],
  notes: ["The list preserves the supplied order. Format relative time in the caller's locale."],
  related: ["avatar", "badge", "card"],
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Timeline",
  category: "data",
  description: "Show what happened and when, in order. A quiet rail with one marker per event.",
  summary: "A vertical event history with toned markers, icon slots, mono timestamps and a pulsing current step.",
  keywords: ["timeline", "history", "activity", "events", "audit log", "steps"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Timeline, TimelineItem } from "@/components/wlkr/timeline"

<Timeline>
  <TimelineItem title="Deployed to production" time="09:42" tone="success" />
  <TimelineItem title="Build started" time="09:38" />
</Timeline>`,
  examples: [
    { id: "basic", title: "Basic", description: "Use plain dots when the titles carry the meaning and the order is the point." },
    { id: "icons", title: "Icons and tones", description: "Add an icon and a tone when events differ in kind and a reader scans for one of them." },
    { id: "current", title: "Current step", description: "Mark the step in progress so a reader can see where a process stands." },
    { id: "sizes", title: "Sizes", description: "Use the small size in side panels and dense cards." },
  ],
  api: [
    { title: "Timeline", props: [
      { name: "size", type: '"sm" | "default"', default: '"default"', description: "Sets marker size, text size and the gap between items." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the timeline sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"ol">', description: "Native ol props and ref pass through, except `style`. `className` is added after the timeline's own classes, which win any conflict." },
    ] },
    { title: "TimelineItem", props: [
      { name: "title", type: "ReactNode", description: "The event, in a few words." },
      { name: "time", type: "ReactNode", description: "Timestamp shown in mono at the inline end." },
      { name: "dateTime", type: "string", description: "Machine-readable date for the time element." },
      { name: "icon", type: "ReactNode", description: "Replaces the dot with an icon in a small circle." },
      { name: "tone", type: '"neutral" | "success" | "warning" | "danger" | "brand"', default: '"neutral"', description: "Colours the marker." },
      { name: "current", type: "boolean", description: "Marks the step in progress with a pulsing ring and aria-current." },
      { name: "children", type: "ReactNode", description: "Optional detail under the title." },
      { name: "...props", type: 'React.ComponentProps<"li">', description: "Native li props pass through, except `style`." },
    ] },
  ],
  notes: [
    "Renders an ordered list, so screen readers announce the number of events and each position.",
    "Tone only colours the marker. Say the outcome in the title so colour is never the only cue.",
    "The current ring stops pulsing and stays as a still ring under reduced motion.",
  ],
  related: ["feed", "checklist", "progress", "card"],
}

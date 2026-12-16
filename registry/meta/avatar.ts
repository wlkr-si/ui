import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Avatar",
  category: "media",
  description: "Show a person or team with an image or initials. Stack several avatars to show a group.",
  summary: "A circular avatar with image loading, initials fallback, four control sizes and an overlapping group.",
  keywords: ["avatar", "profile", "initials", "team", "group", "image"],
  since: "0.29.0",
  usage: `import { Avatar, AvatarGroup } from "@/components/wlkr/avatar"

<AvatarGroup aria-label="Project members" max={2}>
  <Avatar name="Mina Chen" src="/people/mina.jpg" />
  <Avatar name="Sam Lee" />
  <Avatar name="Priya Raman" />
</AvatarGroup>`,
  examples: [
    { id: "image", title: "Image", description: "Use a profile or team image when one is available." },
    { id: "initials", title: "Initials", description: "Lead with initials when a person has no profile image." },
    { id: "fallback", title: "Image fallback", description: "Keep the person's initials visible when their image is loading or fails to load." },
    { id: "sizes", title: "Sizes", description: "Use the same size as an adjacent control to keep their heights aligned." },
    { id: "group", title: "Stacked group", description: "Group avatars at the same size and use max to collapse additional members into a count." },
  ],
  api: [
    { title: "Avatar", props: [
      { name: "name", type: "string", description: "Names the avatar and supplies its default initials. Pass an empty string when adjacent text already provides the name." },
      { name: "src", type: "string", description: "Image URL. The fallback remains visible until the image loads." },
      { name: "initials", type: "string", description: "Overrides the initials taken from the first and last words of the name." },
      { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "24, 28, 32 or 36px on the shared control scale." },
      { name: "tone", type: '"neutral" | "brand"', default: '"neutral"', description: "The fill behind the image or initials. `brand` suits a logo mark drawn for the brand green." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the avatar sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"span\">", description: "Native span props and ref pass through, except `style` and `role`. `className` is added after the avatar's own classes, which win any conflict." },
    ] },
    { title: "AvatarGroup", props: [
      { name: "children", type: "React.ReactNode", description: "The avatars in display order." },
      { name: "max", type: "number", description: "Maximum number of avatars to show before the remaining members appear as a count." },
      { name: "aria-label", type: "string", description: "Names the group, such as Project members." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the group sits: margins, width, flex and grid placement." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the group's own classes." },
    ] },
  ],
  notes: ["The accessible name stays the same when the image is replaced by initials."],
  related: ["pixel-avatar"],
  dependencies: ["radix-ui", "lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}

import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Card",
  category: "basics",
  order: 9,
  description: "Group related content, headings and controls in a raised panel.",
  summary: "A raised panel with composable slots for a heading, tools, content and a footer.",
  keywords: ["card", "surface", "panel", "header", "caption"],
  since: "0.25.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardCaption } from "@/components/wlkr/card"

<Card>
  <CardHeader>
    <CardTitle>Goldberg Variations</CardTitle>
  </CardHeader>
  <CardContent>Johann Sebastian Bach</CardContent>
  <CardFooter><CardCaption>Recorded in Leipzig, 2026</CardCaption></CardFooter>
</Card>`,
  examples: [
    { id: "content", title: "Content only", description: "Use a card on its own to group content that already has a heading nearby." },
    { id: "with-tools", title: "Header with tools", description: "Put a control beside the title when it acts on the card's content." },
    { id: "with-caption", title: "Footer with caption", description: "Put supporting details such as a source or date in the footer." }
  ],
  api: [
    {
      title: "Card",
      props: [
        { name: "tint", type: "boolean", description: "Sets the group on a flat tint of the page. Off by default: space and the title hold it together." },
        {
          name: "children",
          type: "ReactNode",
          description: "Content to place inside the raised surface."
        },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the card sits: margins, width, flex and grid placement. Nothing that changes its look." },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through, except `style`. `className` is added after the card's own classes, which win any conflict."
        }
      ]
    },
    {
      title: "CardHeader",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Wrapping row for a title and tools."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through, except `style`. `className` is added after the part's own classes."
        }
      ]
    },
    {
      title: "CardTitle",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Semibold heading in the text-md size."
        },
        {
          name: "as",
          type: '"h2" | "h3" | "h4"',
          default: '"h3"',
          description: "The heading level that fits the page's outline."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"h3\">",
          description: "Native h3 props and ref pass through, except `style`. `className` is added after the title's own classes."
        }
      ]
    },
    {
      title: "CardTools",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Controls placed at the end of the header."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through, except `style`. `className` is added after the part's own classes."
        }
      ]
    },
    {
      title: "CardContent",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Main content of the card."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through, except `style`. `className` is added after the part's own classes."
        }
      ]
    },
    {
      title: "CardFooter",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Supporting content or controls below the main content."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through, except `style`. `className` is added after the part's own classes."
        }
      ]
    },
    {
      title: "CardCaption",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Supporting text in the text-xs size and content-secondary colour."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"p\">",
          description: "Native p props and ref pass through, except `style`. `className` is added after the caption's own classes."
        }
      ]
    }
  ],
  notes: [
    "Give each control inside the card an accessible name.",
    "CardTitle renders h3. Match the surrounding document heading order when composing the screen.",
    "All sections are optional. Card supplies the surface and spacing between sections.",
    "Straight inside a SidePanel a card takes a 16px inset, tinted or not, so the panel's cards line up."
  ],
  related: [
    "stat",
    "menu"
  ]
}

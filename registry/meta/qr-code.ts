import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "QR code",
  category: "media",
  description: "A link you can point a phone at. Drawn in the page's ink, with nothing around it.",
  summary: "A QR code rendered as one SVG shape, encoded in the component with no dependency, in the page's text colour.",
  keywords: ["qr", "qr code", "barcode", "scan", "link", "share", "mobile", "pairing"],
  since: "0.31.0",
  usage: `import { QrCode } from "@/components/wlkr/qr-code"

<QrCode value="https://ui.wlkr.si" />
<QrCode value="https://ui.wlkr.si" size={96} />
<QrCode value="https://ui.wlkr.si" quiet={4} label="Open wlkr/ui on your phone" />`,
  examples: [
    { id: "default", title: "Default", description: "Give it a link. It takes the text colour, so it follows the theme." },
    { id: "sizes", title: "Sizes", description: "Set `size` in pixels. Keep each module at least 2px wide on screen so a camera can resolve it." },
    { id: "quiet", title: "Quiet zone", description: "Add `quiet` modules of clear space when the code sits close to other marks, or will be printed." },
  ],
  api: [{
    props: [
      { name: "value", type: "string", description: "The text or link to encode. Up to 213 bytes of UTF-8; longer values render nothing and say so in the label." },
      { name: "size", type: "number", default: "160", description: "Width and height in pixels. It never grows wider than its container." },
      { name: "quiet", type: "number", default: "0", description: "Clear modules left around the code." },
      { name: "label", type: "string", default: "\"QR code for\" and the value", description: "Read in place of the pattern." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the code sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"svg\">", description: "Native svg props pass through, except `style`. `className` is added after the code's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "The code is encoded in the component: byte mode, error correction level M, versions 1 to 10. There is no network request and no dependency.",
    "It is drawn in the text colour on whatever is behind it, so in a dark theme the code is light on dark. Phone cameras read that; some older scanners do not. Set it on a light surface with a dark colour where it has to scan everywhere.",
    "A QR code is not text. Put the link beside it as well, for anyone who cannot scan.",
    "It renders on the server and ships no client script.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
  related: ["pixel-image", "copy-command", "secret-field"],
}

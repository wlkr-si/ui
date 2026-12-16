import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Dropzone",
  category: "inputs",
  description: "A place to drop files, or click to pick them. Chosen files are listed below with their size.",
  summary: "A file drop target with type and size limits, a chosen-file list and notes for rejected files.",
  keywords: ["dropzone", "upload", "file", "drag and drop", "attachment", "input"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Dropzone } from "@/components/wlkr/dropzone"

<Dropzone accept=".png,.jpg,.pdf" maxSize={10 * 1024 * 1024} multiple onFiles={(files) => upload(files)} />`,
  examples: [
    { id: "basic", title: "Basic", description: "Use it when one file is expected, such as a workspace logo." },
    { id: "multiple", title: "Multiple files", description: "Allow several files when people attach a batch, such as invoices for a month." },
    { id: "limits", title: "Type and size limits", description: "Set the accepted types and a size limit so a wrong file is turned away with a reason." },
    { id: "disabled", title: "Disabled", description: "Disable the target while uploads are not allowed, such as on a full storage plan." },
  ],
  api: [{ props: [
    { name: "accept", type: "string", description: "Comma-separated extensions or MIME types, as on a file input. Dropped files are checked against it too." },
    { name: "multiple", type: "boolean", description: "Allows several files. Without it a new file replaces the current one." },
    { name: "maxSize", type: "number", description: "Largest accepted file, in bytes." },
    { name: "onFiles", type: "(files: File[]) => void", description: "Called with the full list of chosen files after every add or remove." },
    { name: "onReject", type: "(rejections: DropzoneRejection[]) => void", description: "Called with the files that were turned away and the reason for each." },
    { name: "disabled", type: "boolean", description: "Stops picking, dropping and removing." },
    { name: "name", type: "string", description: "Name of the hidden file input." },
    { name: "label", type: "string", default: '"Drop files here or"', description: "The primary line, before the browse text." },
    { name: "browseLabel", type: "string", default: '"browse"', description: "The underlined text that reads as the picker button." },
    { name: "hint", type: "string", description: "Replaces the accepted-types line built from accept and maxSize." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the dropzone sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through to the root, except `style`. `className` is added after the dropzone's own classes, which win any conflict." },
  ] }],
  notes: [
    "The whole target is a label around a visually hidden file input, so a click anywhere opens the picker and the input takes keyboard focus in the normal tab order.",
    "Rejected files are listed with a written reason and an icon, never by colour alone. The list is replaced on the next pick or drop.",
    "The component keeps the chosen files itself and reports them through onFiles. Uploading is left to the app.",
    "The file list is a polite live region, so additions and rejections are announced.",
    "Under reduced motion the icon stays put and new rows appear without a slide.",
  ],
  related: ["input", "field", "progress", "button"],
}

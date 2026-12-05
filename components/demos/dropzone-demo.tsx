import { Dropzone } from "@/registry/wlkr/dropzone"

export function DropzoneDemo() {
  return <div style={{ inlineSize: "100%", maxInlineSize: "calc(var(--wlkr-space-20) * 4)" }}>
    <Dropzone multiple accept=".png,.jpg,.pdf" maxSize={10 * 1024 * 1024} />
  </div>
}

"use client"

import * as React from "react"
import { CircleAlert, File as FileGlyph, Upload, X } from "lucide-react"
import { cn } from "@/lib/utils"

export type DropzoneRejection = { file: File; reason: "type" | "size" | "count" }
export type DropzoneProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  accept?: string
  multiple?: boolean
  /** Largest accepted file, in bytes. */
  maxSize?: number
  /** Receives the full list of chosen files after every add or remove. */
  onFiles?: (files: File[]) => void
  onReject?: (rejections: DropzoneRejection[]) => void
  disabled?: boolean
  name?: string
  label?: string
  browseLabel?: string
  /** Replaces the line built from accept and maxSize. */
  hint?: string
}

const styles = `
.wlkr-dropzone {
  --wlkr-dropzone-icon: var(--wlkr-space-4);
  --wlkr-dropzone-badge: var(--wlkr-space-10);
  box-sizing: border-box;
  display: grid;
  gap: var(--wlkr-space-2);
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
}
.wlkr-dropzone-target {
  position: relative;
  box-sizing: border-box;
  display: grid;
  justify-items: center;
  gap: var(--wlkr-space-1);
  min-inline-size: 0;
  padding: var(--wlkr-space-8) var(--wlkr-space-5);
  border: var(--wlkr-control-border) dashed var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
  background: transparent;
  color: var(--wlkr-content-secondary);
  text-align: center;
  cursor: pointer;
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-dropzone-target:has(.wlkr-dropzone-input:focus-visible) {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-dropzone-input {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  inline-size: 1px;
  block-size: 1px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  opacity: 0;
  white-space: nowrap;
}
.wlkr-dropzone-badge {
  display: grid;
  place-items: center;
  inline-size: var(--wlkr-dropzone-badge);
  block-size: var(--wlkr-dropzone-badge);
  margin-block-end: var(--wlkr-space-2);
  border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-fill-subtle);
  color: var(--wlkr-content-secondary);
  transition: transform var(--wlkr-duration-base) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-dropzone svg { inline-size: var(--wlkr-dropzone-icon); block-size: var(--wlkr-dropzone-icon); flex: none; }
.wlkr-dropzone-title { font-size: var(--wlkr-text-sm); line-height: 1.4; overflow-wrap: anywhere; }
.wlkr-dropzone-browse {
  color: var(--wlkr-content-primary);
  font-weight: var(--wlkr-weight-medium);
  text-decoration: underline;
  text-decoration-color: var(--wlkr-border-strong);
  text-underline-offset: var(--wlkr-space-1);
}
.wlkr-dropzone-hint { color: var(--wlkr-content-tertiary); font-size: var(--wlkr-text-xs); line-height: 1.4; overflow-wrap: anywhere; }
.wlkr-dropzone[data-dragging] .wlkr-dropzone-target { border-color: var(--wlkr-border-strong); background: var(--wlkr-fill-subtle); }
.wlkr-dropzone[data-dragging] .wlkr-dropzone-badge { color: var(--wlkr-content-primary); transform: translateY(calc(var(--wlkr-space-1) * -1)); }
.wlkr-dropzone[data-disabled] .wlkr-dropzone-target { opacity: var(--wlkr-disabled-opacity); cursor: not-allowed; }
.wlkr-dropzone-lists { display: grid; gap: var(--wlkr-space-1_5); min-inline-size: 0; }
.wlkr-dropzone-lists:empty { display: none; }
.wlkr-dropzone-list { display: grid; gap: var(--wlkr-space-1_5); min-inline-size: 0; margin: 0; padding: 0; list-style: none; }
.wlkr-dropzone-file {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--wlkr-space-2);
  min-block-size: var(--wlkr-control-h-lg);
  padding-block: var(--wlkr-space-1);
  padding-inline: var(--wlkr-space-3) var(--wlkr-space-1_5);
  border: var(--wlkr-control-border) solid var(--wlkr-border-subtle);
  border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-raised);
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-sm);
  line-height: 1.4;
  animation: wlkr-dropzone-in var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-dropzone-name { overflow: hidden; color: var(--wlkr-content-primary); text-overflow: ellipsis; white-space: nowrap; }
.wlkr-dropzone-size {
  color: var(--wlkr-content-secondary);
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-text-xs);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.wlkr-dropzone-file[data-rejected] > svg, .wlkr-dropzone-note { color: var(--wlkr-danger); }
.wlkr-dropzone-note { font-size: var(--wlkr-text-xs); white-space: nowrap; }
.wlkr-dropzone-remove {
  position: relative;
  display: inline-grid;
  place-items: center;
  inline-size: var(--wlkr-control-h-xs);
  block-size: var(--wlkr-control-h-xs);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--wlkr-radius-sm);
  background: transparent;
  color: var(--wlkr-content-tertiary);
  font-family: inherit;
  cursor: pointer;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-dropzone-remove::after { content: ""; position: absolute; inset: calc(var(--wlkr-space-1_5) * -1); }
.wlkr-dropzone-remove:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-dropzone-remove:active { transform: scale(var(--wlkr-press-scale)); }
@keyframes wlkr-dropzone-in {
  from { opacity: 0; transform: translateY(var(--wlkr-space-1)); }
  to { opacity: 1; transform: translateY(0); }
}
@media (hover: hover) and (pointer: fine) {
  .wlkr-dropzone:not([data-disabled]) .wlkr-dropzone-target:hover { border-color: var(--wlkr-border-strong); }
  .wlkr-dropzone-remove:hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-dropzone-target, .wlkr-dropzone-badge, .wlkr-dropzone-remove { transition: none; }
  .wlkr-dropzone[data-dragging] .wlkr-dropzone-badge, .wlkr-dropzone-remove:active { transform: none; }
  .wlkr-dropzone-file { animation: none; }
}
`

const groups: Record<string, string> = { image: "Images", video: "Video", audio: "Audio", text: "Text" }

function acceptTokens(accept?: string) {
  return (accept ?? "").split(",").map((token) => token.trim().toLowerCase()).filter(Boolean)
}

function matchesAccept(file: File, accept?: string) {
  const tokens = acceptTokens(accept)
  if (tokens.length === 0) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return tokens.some((token) => {
    if (token.startsWith(".")) return name.endsWith(token)
    if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1))
    return type === token
  })
}

function formatSize(bytes: number) {
  const units = ["B", "KB", "MB", "GB", "TB"]
  let amount = bytes
  let unit = 0
  while (amount >= 1024 && unit < units.length - 1) {
    amount /= 1024
    unit += 1
  }
  return (unit === 0 || amount >= 100 ? Math.round(amount) : Number(amount.toFixed(1))) + " " + units[unit]
}

function describe(accept?: string, maxSize?: number) {
  const kinds = [...new Set(acceptTokens(accept).map((token) => {
    if (token.startsWith(".")) return token.slice(1).toUpperCase()
    const [group, subtype] = token.split("/")
    return subtype === "*" ? groups[group] ?? group : (subtype ?? group).toUpperCase()
  }))]
  const list = kinds.length > 1 ? kinds.slice(0, -1).join(", ") + " or " + kinds[kinds.length - 1] : kinds[0] ?? "Any file"
  return maxSize === undefined ? list : list + " up to " + formatSize(maxSize)
}

function fileKey(file: File) {
  return file.name + ":" + file.size + ":" + file.lastModified
}

export function Dropzone({
  accept,
  multiple,
  maxSize,
  onFiles,
  onReject,
  disabled,
  name,
  label = "Drop files here or",
  browseLabel = "browse",
  hint,
  className,
  ...props
}: DropzoneProps) {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejected, setRejected] = React.useState<DropzoneRejection[]>([])
  const [dragging, setDragging] = React.useState(false)
  const depth = React.useRef(0)

  function add(incoming: File[]) {
    if (disabled || incoming.length === 0) return
    const accepted: File[] = []
    const refused: DropzoneRejection[] = []
    for (const file of incoming) {
      if (!matchesAccept(file, accept)) refused.push({ file, reason: "type" })
      else if (maxSize !== undefined && file.size > maxSize) refused.push({ file, reason: "size" })
      else if (!multiple && accepted.length > 0) refused.push({ file, reason: "count" })
      else accepted.push(file)
    }
    setRejected(refused)
    if (refused.length > 0) onReject?.(refused)
    if (accepted.length === 0) return
    const known = new Set(files.map(fileKey))
    const next = multiple ? [...files, ...accepted.filter((file) => !known.has(fileKey(file)))] : accepted
    setFiles(next)
    onFiles?.(next)
  }

  function remove(file: File) {
    const next = files.filter((entry) => entry !== file)
    setFiles(next)
    onFiles?.(next)
  }

  function carriesFiles(event: React.DragEvent) {
    return Array.from(event.dataTransfer.types).includes("Files")
  }

  function reason(rejection: DropzoneRejection) {
    if (rejection.reason === "type") return "File type not accepted"
    if (rejection.reason === "count") return "Only one file allowed"
    return maxSize === undefined ? "File is too large" : "Larger than " + formatSize(maxSize)
  }

  return <>
    <style href="wlkr-dropzone" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-dropzone", className)} data-dragging={dragging || undefined} data-disabled={disabled || undefined}>
      <label
        className="wlkr-dropzone-target"
        onDragEnter={(event) => {
          if (disabled || !carriesFiles(event)) return
          event.preventDefault()
          depth.current += 1
          setDragging(true)
        }}
        onDragOver={(event) => {
          if (disabled || !carriesFiles(event)) return
          event.preventDefault()
        }}
        onDragLeave={() => {
          depth.current = Math.max(0, depth.current - 1)
          if (depth.current === 0) setDragging(false)
        }}
        onDrop={(event) => {
          if (disabled) return
          event.preventDefault()
          depth.current = 0
          setDragging(false)
          add(Array.from(event.dataTransfer.files))
        }}
      >
        <input
          className="wlkr-dropzone-input"
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            const input = event.currentTarget
            const picked = Array.from(input.files ?? [])
            input.value = ""
            add(picked)
          }}
        />
        <span className="wlkr-dropzone-badge"><Upload aria-hidden="true" /></span>
        <span className="wlkr-dropzone-title">{label} <span className="wlkr-dropzone-browse">{browseLabel}</span></span>
        <span className="wlkr-dropzone-hint">{hint ?? describe(accept, maxSize)}</span>
      </label>
      <div className="wlkr-dropzone-lists" aria-live="polite">
        {files.length > 0 && <ul className="wlkr-dropzone-list" aria-label="Chosen files">
          {files.map((file) => <li key={fileKey(file)} className="wlkr-dropzone-file">
            <FileGlyph aria-hidden="true" />
            <span className="wlkr-dropzone-name" title={file.name}>{file.name}</span>
            <span className="wlkr-dropzone-size">{formatSize(file.size)}</span>
            <button type="button" className="wlkr-dropzone-remove" aria-label={"Remove " + file.name} disabled={disabled} onClick={() => remove(file)}>
              <X aria-hidden="true" />
            </button>
          </li>)}
        </ul>}
        {rejected.length > 0 && <ul className="wlkr-dropzone-list" aria-label="Rejected files">
          {rejected.map((rejection) => <li key={fileKey(rejection.file)} className="wlkr-dropzone-file" data-rejected="">
            <CircleAlert aria-hidden="true" />
            <span className="wlkr-dropzone-name" title={rejection.file.name}>{rejection.file.name}</span>
            <span className="wlkr-dropzone-note">{reason(rejection)}</span>
            <button
              type="button"
              className="wlkr-dropzone-remove"
              aria-label={"Dismiss " + rejection.file.name}
              onClick={() => setRejected(rejected.filter((entry) => entry !== rejection))}
            >
              <X aria-hidden="true" />
            </button>
          </li>)}
        </ul>}
      </div>
    </div>
  </>
}

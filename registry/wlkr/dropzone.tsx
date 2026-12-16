"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { CircleAlert, File as FileGlyph, Upload, X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, font, media, press, radius, space, text, weight } from "./tokens.stylex"

export type DropzoneRejection = { file: File; reason: "type" | "size" | "count" }
export type DropzoneProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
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
  /** Where the dropzone sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Dropzone has. Everything else comes from the tokens. */
const local = {
  leading: 1.4,
}

const slideIn = stylex.keyframes({
  from: { opacity: 0, transform: `translateY(${space[1]})` },
  to: { opacity: 1, transform: "translateY(0)" },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: space[2],
    inlineSize: "100%",
    minInlineSize: 0,
    fontFamily: "inherit",
  },
  target: {
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    justifyItems: "center",
    gap: space[1],
    minInlineSize: 0,
    paddingBlock: space[8],
    paddingInline: space[5],
    borderWidth: control.border,
    borderStyle: "dashed",
    borderColor: color.borderDefault,
    borderRadius: radius.xl,
    backgroundColor: "transparent",
    color: color.contentSecondary,
    textAlign: "center",
    cursor: "pointer",
    transitionProperty: { default: "border-color, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, [stylex.when.descendant(":focus-visible")]: focus.width },
    outlineStyle: { default: null, [stylex.when.descendant(":focus-visible")]: "solid" },
    outlineColor: { default: null, [stylex.when.descendant(":focus-visible")]: color.focusRing },
    outlineOffset: { default: null, [stylex.when.descendant(":focus-visible")]: focus.offset },
  },
  targetLive: {
    borderColor: { default: color.borderDefault, [media.hover]: { default: color.borderDefault, ":hover": color.borderStrong } },
  },
  targetDragging: { borderColor: color.borderStrong, backgroundColor: color.fillSubtle },
  targetDisabled: { opacity: faded.opacity, cursor: "not-allowed" },
  /** The real file input, hidden but focusable. The target shows its focus. */
  input: {
    position: "absolute",
    insetBlockStart: 0,
    insetInlineStart: 0,
    inlineSize: "1px",
    blockSize: "1px",
    margin: 0,
    padding: 0,
    overflow: "hidden",
    clipPath: "inset(50%)",
    opacity: 0,
    whiteSpace: "nowrap",
  },
  badge: {
    display: "grid",
    placeItems: "center",
    inlineSize: space[10],
    blockSize: space[10],
    marginBlockEnd: space[2],
    borderRadius: radius.lg,
    backgroundColor: color.fillSubtle,
    color: color.contentSecondary,
    transitionProperty: { default: "transform, color", [media.reducedMotion]: "none" },
    transitionDuration: `${duration.base}, ${duration.fast}`,
    transitionTimingFunction: ease.out,
  },
  badgeDragging: {
    color: color.contentPrimary,
    transform: { default: `translateY(calc(${space[1]} * -1))`, [media.reducedMotion]: "none" },
  },
  icon: { inlineSize: space[4], blockSize: space[4], flex: "none" },
  title: { fontSize: text.sm, lineHeight: local.leading, overflowWrap: "anywhere" },
  browse: {
    color: color.contentPrimary,
    fontWeight: weight.medium,
    textDecorationLine: "underline",
    textDecorationColor: color.borderStrong,
    textUnderlineOffset: space[1],
  },
  hint: { color: color.contentTertiary, fontSize: text.xs, lineHeight: local.leading, overflowWrap: "anywhere" },
  lists: { display: { default: "grid", ":empty": "none" }, gap: space["1_5"], minInlineSize: 0 },
  list: { display: "grid", gap: space["1_5"], minInlineSize: 0, margin: 0, padding: 0, listStyleType: "none" },
  file: {
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr) auto auto",
    alignItems: "center",
    gap: space[2],
    minBlockSize: control.hLg,
    paddingBlock: space[1],
    paddingInlineStart: space[3],
    paddingInlineEnd: space["1_5"],
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderSubtle,
    borderRadius: radius.lg,
    backgroundColor: color.surfaceRaised,
    color: color.contentSecondary,
    fontSize: text.sm,
    lineHeight: local.leading,
    animationName: { default: slideIn, [media.reducedMotion]: "none" },
    animationDuration: duration.base,
    animationTimingFunction: ease.out,
  },
  name: { overflow: "hidden", color: color.contentPrimary, textOverflow: "ellipsis", whiteSpace: "nowrap" },
  size: {
    color: color.contentSecondary,
    fontFamily: `${font.mono}`,
    fontSize: text.xs,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  note: { color: color.danger, fontSize: text.xs, whiteSpace: "nowrap" },
  danger: { color: color.danger },
  remove: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    inlineSize: control.hXs,
    blockSize: control.hXs,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: { default: color.contentTertiary, [media.hover]: { default: color.contentTertiary, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    cursor: "pointer",
    transitionProperty: { default: "background-color, color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    /** A larger hit area than the 24px it shows. */
    "::after": { content: "''", position: "absolute", inset: `calc(${space["1_5"]} * -1)` },
  },
})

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
  xstyle,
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

  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-dragging={dragging || undefined} data-disabled={disabled || undefined}>
      <label
        {...stylex.props(styles.target, disabled ? styles.targetDisabled : styles.targetLive, dragging && styles.targetDragging)}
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
          {...stylex.props(styles.input, stylex.defaultMarker())}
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
        <span {...stylex.props(styles.badge, dragging && styles.badgeDragging)}><Upload aria-hidden="true" {...stylex.props(styles.icon)} /></span>
        <span {...stylex.props(styles.title)}>{label} <span {...stylex.props(styles.browse)}>{browseLabel}</span></span>
        <span {...stylex.props(styles.hint)}>{hint ?? describe(accept, maxSize)}</span>
      </label>
      <div {...stylex.props(styles.lists)} aria-live="polite">
        {files.length > 0 && <ul {...stylex.props(styles.list)} aria-label="Chosen files">
          {files.map((file) => <li key={fileKey(file)} {...stylex.props(styles.file)}>
            <FileGlyph aria-hidden="true" {...stylex.props(styles.icon)} />
            <span {...stylex.props(styles.name)} title={file.name}>{file.name}</span>
            <span {...stylex.props(styles.size)}>{formatSize(file.size)}</span>
            <button type="button" {...stylex.props(styles.remove)} aria-label={"Remove " + file.name} disabled={disabled} onClick={() => remove(file)}>
              <X aria-hidden="true" {...stylex.props(styles.icon)} />
            </button>
          </li>)}
        </ul>}
        {rejected.length > 0 && <ul {...stylex.props(styles.list)} aria-label="Rejected files">
          {rejected.map((rejection) => <li key={fileKey(rejection.file)} {...stylex.props(styles.file)} data-rejected="">
            <CircleAlert aria-hidden="true" {...stylex.props(styles.icon, styles.danger)} />
            <span {...stylex.props(styles.name)} title={rejection.file.name}>{rejection.file.name}</span>
            <span {...stylex.props(styles.note)}>{reason(rejection)}</span>
            <button
              type="button"
              {...stylex.props(styles.remove)}
              aria-label={"Dismiss " + rejection.file.name}
              onClick={() => setRejected(rejected.filter((entry) => entry !== rejection))}
            >
              <X aria-hidden="true" {...stylex.props(styles.icon)} />
            </button>
          </li>)}
        </ul>}
      </div>
    </div>
  )
}

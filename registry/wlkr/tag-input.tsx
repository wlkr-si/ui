"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, focus, media, space, text } from "./tokens.stylex"

export type TagInputProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "style"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  /** Most tags allowed. Further adds are refused. */
  max?: number
  disabled?: boolean
  "aria-label"?: string
  /** Where the tag input sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only TagInput has. Everything else comes from the tokens. */
const local = {
  tracking: ".06em",
  /** Text on a focused tag, which fills with the brand colour. */
  focusInk: "#000",
  removeSize: "18px",
  removeDim: 0.6,
  crossSize: "8px",
  fieldBasis: "80px",
  shake: "320ms",
  shakeFar: "4px",
  shakeNear: "2px",
}

/** Two copies of the same shake, so a repeat duplicate swaps the name and restarts it. */
const shakeA = stylex.keyframes({
  "0%": { transform: "translateX(0)" },
  "20%": { transform: `translateX(-${local.shakeFar})` },
  "40%": { transform: `translateX(${local.shakeFar})` },
  "60%": { transform: `translateX(-${local.shakeNear})` },
  "80%": { transform: `translateX(${local.shakeNear})` },
  "100%": { transform: "translateX(0)" },
})
const shakeB = stylex.keyframes({
  from: { transform: "translateX(0)" },
  "20%": { transform: `translateX(-${local.shakeFar})` },
  "40%": { transform: `translateX(${local.shakeFar})` },
  "60%": { transform: `translateX(-${local.shakeNear})` },
  "80%": { transform: `translateX(${local.shakeNear})` },
  to: { transform: "translateX(0)" },
})

const styles = stylex.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space["1_5"],
    minWidth: 0,
    width: "100%",
    paddingBlock: space["1_5"],
    paddingInline: 0,
    borderBottomWidth: control.border,
    borderBottomStyle: "solid",
    borderBottomColor: { default: color.borderDefault, ":focus-within": color.brand },
    boxShadow: { default: null, ":focus-within": `0 ${control.border} 0 0 ${color.brand}` },
    color: color.contentPrimary,
    cursor: "text",
  },
  rootDisabled: { opacity: faded.opacity, cursor: "not-allowed" },
  list: { display: "contents", listStyleType: "none", margin: 0, padding: 0 },
  item: { display: "inline-flex" },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    gap: space[1],
    height: control.hXs,
    paddingBlock: 0,
    paddingRight: space["0_5"],
    paddingLeft: space[2],
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: { default: color.borderDefault, ":focus": color.brand },
    borderRadius: 0,
    backgroundColor: { default: color.surfacePage, ":focus": color.brand },
    color: { default: null, ":focus": local.focusInk },
    // The app's own mono stack, which the tags have always used, rather than the WLKR one.
    fontFamily: "var(--font-mono,ui-monospace,monospace)",
    fontSize: text.xs,
    letterSpacing: local.tracking,
    textTransform: "uppercase",
    lineHeight: 1,
    whiteSpace: "nowrap",
    maxWidth: "100%",
    cursor: "default",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  shakeA: {
    borderColor: color.brand,
    animationName: { default: shakeA, [media.reducedMotion]: "none" },
    animationDuration: local.shake,
    animationTimingFunction: "steps(5,end)",
  },
  shakeB: {
    borderColor: color.brand,
    animationName: { default: shakeB, [media.reducedMotion]: "none" },
    animationDuration: local.shake,
    animationTimingFunction: "steps(5,end)",
  },
  text: { overflow: "hidden", textOverflow: "ellipsis" },
  remove: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: local.removeSize,
    height: local.removeSize,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: { default: "transparent", ":hover": color.contentPrimary },
    backgroundImage: "none",
    color: { default: "inherit", ":hover": color.surfacePage },
    font: "inherit",
    cursor: "pointer",
    opacity: { default: local.removeDim, ":hover": 1, ":focus-visible": 1 },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  cross: { width: local.crossSize, height: local.crossSize, shapeRendering: "crispEdges" },
  field: {
    flex: `1 1 ${local.fieldBasis}`,
    minWidth: local.fieldBasis,
    height: control.hXs,
    paddingBlock: 0,
    paddingInline: space["0_5"],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    backgroundImage: "none",
    color: "inherit",
    font: "inherit",
    fontSize: control.fieldTextMd,
    outlineWidth: "medium",
    outlineStyle: "none",
    outlineColor: "currentColor",
    caretColor: color.brand,
    "::placeholder": { color: color.contentSecondary },
  },
  fieldDisabled: { cursor: "not-allowed" },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0,0,0,0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const clean = (raw: string) => raw.replace(/\s+/g, " ").trim()

/** A token field. Type and press Enter or comma; tags are square, mono and uppercase. */
export function TagInput({ value, defaultValue, onValueChange, placeholder, max, disabled, className, xstyle, "aria-label": ariaLabel = "Tags", onClick, ...props }: TagInputProps) {
  const id = React.useId()
  const [inner, setInner] = React.useState<string[]>(defaultValue ?? [])
  const tags = value ?? inner
  const [draft, setDraft] = React.useState("")
  const [shake, setShake] = React.useState<{ tag: string; n: number } | null>(null)
  const [announce, setAnnounce] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const tagRefs = React.useRef(new Map<number, HTMLSpanElement>())
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const full = max !== undefined && tags.length >= max

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const commit = (next: string[]) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  const flagDuplicate = (tag: string) => {
    setShake(s => ({ tag, n: (s?.n ?? 0) + 1 }))
    setAnnounce(`${tag} is already added`)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setShake(null), 360)
  }

  const add = (parts: string[]) => {
    const next = [...tags]
    const lower = next.map(t => t.toLowerCase())
    let added = 0
    for (const raw of parts) {
      const tag = clean(raw)
      if (!tag) continue
      if (max !== undefined && next.length >= max) break
      if (lower.includes(tag.toLowerCase())) { flagDuplicate(next[lower.indexOf(tag.toLowerCase())]); continue }
      next.push(tag); lower.push(tag.toLowerCase()); added++
    }
    if (added) { commit(next); setAnnounce(`Added ${next.slice(-added).join(", ")}`) }
    return added > 0
  }

  const focusTag = (i: number) => {
    if (i < 0) return
    if (i >= tags.length) { inputRef.current?.focus(); return }
    tagRefs.current.get(i)?.focus()
  }

  const remove = (i: number, refocus: boolean) => {
    const tag = tags[i]
    if (tag === undefined || disabled) return
    commit(tags.filter((_, j) => j !== i))
    setAnnounce(`Removed ${tag}`)
    if (refocus) requestAnimationFrame(() => {
      if (i > 0) tagRefs.current.get(i - 1)?.focus()
      else inputRef.current?.focus()
    })
  }

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const el = e.currentTarget
    if (e.key === "Enter" || e.key === ",") {
      if (!draft.trim()) { if (e.key === ",") e.preventDefault(); return }
      e.preventDefault()
      if (add([draft])) setDraft("")
      else if (!full) setDraft("")
    } else if (e.key === "Backspace" && el.selectionStart === 0 && el.selectionEnd === 0 && tags.length) {
      e.preventDefault()
      focusTag(tags.length - 1)
    } else if (e.key === "ArrowLeft" && el.selectionStart === 0 && el.selectionEnd === 0 && tags.length) {
      e.preventDefault()
      focusTag(tags.length - 1)
    }
  }

  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text")
    if (!/[,\n]/.test(text)) return
    e.preventDefault()
    add((draft + text).split(/[,\n\r]+/))
    setDraft("")
  }

  const onTagKey = (e: React.KeyboardEvent<HTMLSpanElement>, i: number) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); focusTag(Math.max(0, i - 1)) }
    else if (e.key === "ArrowRight") { e.preventDefault(); focusTag(i + 1) }
    else if (e.key === "Home") { e.preventDefault(); focusTag(0) }
    else if (e.key === "End") { e.preventDefault(); focusTag(tags.length) }
    else if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); remove(i, true) }
    else if (e.key === "Escape") { e.preventDefault(); inputRef.current?.focus() }
  }

  const sx = stylex.props(styles.root, disabled && styles.rootDisabled, xstyle)
  return (
    <div
      {...props}
      role="group"
      aria-label={ariaLabel}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-disabled={disabled ? "" : undefined}
      onClick={e => { onClick?.(e); if (e.target === e.currentTarget) inputRef.current?.focus() }}
    >
      <ul {...stylex.props(styles.list)} aria-label={`${ariaLabel}, ${tags.length}${max !== undefined ? ` of ${max}` : ""}`}>
        {tags.map((tag, i) => (
          <li key={tag} {...stylex.props(styles.item)}>
            <span
              ref={node => { if (node) tagRefs.current.set(i, node); else tagRefs.current.delete(i) }}
              {...stylex.props(styles.tag, shake?.tag === tag && (shake.n % 2 ? styles.shakeA : styles.shakeB))}
              tabIndex={-1}
              aria-label={`${tag}. Press Backspace to remove.`}
              onKeyDown={e => onTagKey(e, i)}
            >
              <span {...stylex.props(styles.text)} aria-hidden="true">{tag}</span>
              <button type="button" {...stylex.props(styles.remove)} tabIndex={-1} disabled={disabled} aria-label={`Remove ${tag}`} onClick={() => remove(i, false)}>
                <svg viewBox="0 0 8 8" aria-hidden="true" {...stylex.props(styles.cross)}><path d="M0 0h2v2H0zM6 0h2v2H6zM2 2h4v4H2zM0 6h2v2H0zM6 6h2v2H6z" fill="currentColor" /></svg>
              </button>
            </span>
          </li>
        ))}
      </ul>
      <input
        ref={inputRef}
        id={`${id}-field`}
        {...stylex.props(styles.field, disabled && styles.fieldDisabled)}
        value={draft}
        disabled={disabled}
        placeholder={full ? undefined : placeholder}
        aria-label={`Add to ${ariaLabel.toLowerCase()}`}
        aria-describedby={`${id}-hint`}
        readOnly={full}
        enterKeyHint="enter"
        onChange={e => setDraft(e.target.value.replace(/,/g, ""))}
        onKeyDown={onInputKey}
        onPaste={onPaste}
        onBlur={() => { if (draft.trim() && add([draft])) setDraft("") }}
      />
      <span id={`${id}-hint`} {...stylex.props(styles.sr)}>Enter or comma adds a tag. Backspace on an empty field selects the last tag; press it again to remove.{full ? " The limit is reached." : ""}</span>
      <span {...stylex.props(styles.sr)} role="status" aria-live="polite">{announce}</span>
    </div>
  )
}

"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Search, X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, space, text, weight } from "./tokens.stylex"

export type FilterListItem = { id: string; label: string; description?: string; keywords?: string[] }

export type FilterListProps = {
  items: FilterListItem[]
  label?: string
  placeholder?: string
  /** Added to the root after its own classes, which win any conflict. */
  className?: string
  /** Where the list sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only FilterList has. Everything else comes from the tokens. */
const local = {
  /** A full touch target tall. */
  target: "44px",
  clearWidth: "36px",
  ring: "5px",
  /** Line heights for the 12, 14 and 16px sizes. */
  leadingXs: "16px",
  leadingSm: "20px",
  leadingMd: "24px",
  /** From this width the field's text drops to 14px. */
  wide: "@media (min-width: 48rem)",
  /** A short bar under the icon marks the focused field in place of an outline. */
  markWidth: "16px",
  markHeight: "2px",
  markLift: "1px",
  fade: "150ms",
  fadeCurve: "cubic-bezier(.4, 0, .2, 1)",
}

const styles = stylex.create({
  root: { display: "flex", width: "100%", flexDirection: "column", gap: space[5] },
  search: {
    "--wlkr-filter-list-icon": { default: color.contentSecondary, ":focus-within": color.contentPrimary },
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: space[3],
    "::after": {
      content: { default: null, ":focus-within": "''" },
      position: "absolute",
      left: 0,
      bottom: local.markLift,
      width: local.markWidth,
      height: local.markHeight,
      backgroundColor: color.contentPrimary,
    },
  },
  searchIcon: { width: control.iconMd, height: control.iconMd, flexShrink: 0, color: "var(--wlkr-filter-list-icon)" },
  /** No box and no ring: the icon and the bar beneath it show focus. */
  input: {
    width: "100%",
    minWidth: 0,
    height: local.target,
    minHeight: local.target,
    paddingBlock: space[1],
    paddingLeft: 0,
    paddingRight: space[3],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: { default: "currentColor", ":focus-visible": "transparent" },
    borderRadius: 0,
    backgroundColor: "transparent",
    boxShadow: "none",
    color: "inherit",
    fontFamily: "inherit",
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a media query from local
    fontSize: { default: text.lg, [local.wide]: text.md },
    // eslint-disable-next-line @stylexjs/valid-styles -- as above
    lineHeight: { default: local.leadingMd, [local.wide]: local.leadingSm },
    outline: "none",
    caretColor: color.contentPrimary,
    // eslint-disable-next-line @stylexjs/valid-styles -- caret-shape is newer than the rule's list; browsers without it ignore it
    caretShape: "block",
    transitionProperty: { default: "color, box-shadow", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    transitionTimingFunction: local.fadeCurve,
    "::placeholder": { color: color.contentSecondary, opacity: 1 },
    "::selection": { backgroundColor: color.actionPrimary, color: color.actionPrimaryInk },
  },
  clear: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: space[2],
    width: local.clearWidth,
    height: local.clearWidth,
    minHeight: local.target,
    paddingBlock: 0,
    paddingLeft: 0,
    paddingRight: space[3],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    color: { default: "inherit", ":hover": color.contentSecondary },
    fontFamily: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.leadingSm,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  clearIcon: { width: control.iconMd, height: control.iconMd, flexShrink: 0, pointerEvents: "none" },
  count: { fontSize: text.xs, lineHeight: local.leadingXs, color: color.contentSecondary },
  list: { display: "flex", flexDirection: "column", gap: space[5] },
  label: { fontSize: text.md, lineHeight: local.leadingSm, fontWeight: weight.medium },
  description: { marginTop: space[1], fontSize: text.md, lineHeight: local.leadingSm, color: color.contentSecondary },
  empty: { fontSize: text.md, lineHeight: local.leadingSm, color: color.contentSecondary },
  sr: { position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: 0 },
})

/** A small searchable list. Matching ignores case and accents, with a live result count. */
export function FilterList({ items, label = "Search items", placeholder = "Find something…", className, xstyle }: FilterListProps) {
  const [query, setQuery] = React.useState("")
  const id = React.useId()
  const input = React.useRef<HTMLInputElement>(null)
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase()
  const words = normalize(query).trim().split(/\s+/).filter(Boolean)
  const results = items.filter(item => words.every(word => normalize([item.label, item.description, ...(item.keywords ?? [])].join(" ")).includes(word)))
  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div {...stylex.props(styles.search)}>
        <Search aria-hidden="true" {...stylex.props(styles.searchIcon)} />
        <label htmlFor={id} {...stylex.props(styles.sr)}>{label}</label>
        <input {...stylex.props(styles.input)} ref={input} id={id} type="search" placeholder={placeholder} value={query} onChange={event => setQuery(event.target.value)} aria-describedby={`${id}-count`} />
        {query && <button type="button" {...stylex.props(styles.clear)} aria-label="Clear search" onClick={() => { setQuery(""); input.current?.focus() }}><X aria-hidden="true" {...stylex.props(styles.clearIcon)} /></button>}
      </div>
      <p id={`${id}-count`} role="status" {...stylex.props(styles.count)}>{results.length} {results.length === 1 ? "result" : "results"}</p>
      <ul {...stylex.props(styles.list)}>
        {results.map(item => <li key={item.id}><p {...stylex.props(styles.label)}>{item.label}</p>{item.description && <p {...stylex.props(styles.description)}>{item.description}</p>}</li>)}
      </ul>
      {results.length === 0 && <p {...stylex.props(styles.empty)}>No matches. Try another search or clear the filter.</p>}
    </div>
  )
}

"use client"

import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowUpRight, Check, ChevronRight } from "lucide-react"
import { Progress } from "@/registry/wlkr/progress"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, press, radius, space, text } from "./tokens.stylex"

export type ChecklistItem = {
  id: string
  label: string
  done: boolean
} & (
  | { href: string; onClick?: never; onCheckedChange?: never }
  | { onClick: () => void; href?: never; onCheckedChange?: never }
  | { onCheckedChange: (done: boolean) => void; href?: never; onClick?: never }
  | { href?: never; onClick?: never; onCheckedChange?: never }
)

export type ChecklistProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  items: readonly ChecklistItem[]
  progressLabel?: string
  /** Shown when there are no items. */
  emptyText?: string
  /** Where the checklist sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Checklist has. Everything else comes from the tokens. */
const local = {
  rowLeading: 1.35,
}

const styles = stylex.create({
  root: { display: "grid", gap: space[2], minInlineSize: 0, fontFamily: "inherit" },
  list: {
    display: "grid",
    gap: space["0_5"],
    marginBlock: 0,
    // In a card the rows' padding hangs outside, so the marks line up with the heading.
    marginInline: { default: 0, ":where([data-wlkr-card] *)": `calc(-1 * ${space[2]})` },
    padding: 0,
    listStyle: "none",
  },
  row: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-start",
    gap: space[2],
    inlineSize: "100%",
    minBlockSize: control.hMd,
    // One line sits centred in the row; the marks stay with the first line when a label wraps.
    paddingBlock: `calc((${control.hMd} - 1lh) / 2)`,
    paddingInline: space[2],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: "transparent",
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontSize: control.textMd,
    lineHeight: local.rowLeading,
    textAlign: "start",
    textDecoration: "none",
    outlineWidth: { default: null, ":focus-visible": focus.width, ":has(input:focus-visible)": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid", ":has(input:focus-visible)": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing, ":has(input:focus-visible)": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset, ":has(input:focus-visible)": focus.offset },
  },
  /** Rows that do something: a checkbox, a link or a button. */
  pressable: {
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    cursor: "pointer",
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    transitionProperty: { default: "background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  name: { flex: "1", minInlineSize: 0, overflowWrap: "anywhere" },
  nameDone: { color: color.contentSecondary },
  struck: { textDecorationLine: "line-through" },
  mark: {
    boxSizing: "border-box",
    display: "grid",
    flex: "none",
    placeItems: "center",
    marginBlockStart: `calc((1lh - ${control.iconMd}) / 2)`,
    inlineSize: control.iconMd,
    blockSize: control.iconMd,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderStrong,
    borderRadius: radius.sm,
  },
  markDone: { borderColor: color.actionPrimary, backgroundColor: color.actionPrimary, color: color.actionPrimaryInk },
  check: { inlineSize: control.iconXs, blockSize: control.iconXs },
  end: {
    flex: "none",
    marginBlockStart: `calc((1lh - ${control.iconSm}) / 2)`,
    inlineSize: control.iconSm,
    blockSize: control.iconSm,
    color: color.contentSecondary,
  },
  empty: { margin: 0, color: color.chartAxisText, fontSize: text.xs },
  sr: {
    position: "absolute",
    inlineSize: "1px",
    blockSize: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

function ChecklistRow({ item }: { item: ChecklistItem }) {
  const pressable = item.onCheckedChange || item.href !== undefined || item.onClick
  // Static and checkbox rows strike a done label through; links and buttons only dim it.
  const struck = item.done && (item.onCheckedChange || !pressable)
  const row = stylex.props(styles.row, pressable && styles.pressable)
  const content = <>
    <span {...stylex.props(styles.mark, item.done && styles.markDone)} aria-hidden="true">{item.done && <Check {...stylex.props(styles.check)} />}</span>
    <span {...stylex.props(styles.name, item.done && styles.nameDone, struck && styles.struck)}>{item.label}</span>
    {!item.onCheckedChange && <span {...stylex.props(styles.sr)}>{item.done ? "Done" : "To do"}</span>}
  </>

  if (item.onCheckedChange) return <label {...row}>
    <input {...stylex.props(styles.sr)} type="checkbox" checked={item.done} onChange={event => item.onCheckedChange(event.currentTarget.checked)} />
    {content}
  </label>

  if (item.href !== undefined) return <a {...row} href={item.href}>
    {content}<ArrowUpRight {...stylex.props(styles.end)} aria-hidden="true" />
  </a>

  if (item.onClick) return <button {...row} type="button" onClick={item.onClick}>
    {content}<ChevronRight {...stylex.props(styles.end)} aria-hidden="true" />
  </button>

  return <div {...row}>{content}</div>
}

export function Checklist({ items, progressLabel = "Tasks complete", emptyText = "No tasks", className, xstyle, ...props }: ChecklistProps) {
  const complete = items.filter(item => item.done).length

  return <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)}>
    {items.length === 0 ? <p {...stylex.props(styles.empty)}>{emptyText}</p> : <>
      <Progress label={progressLabel} value={complete} max={items.length} size="xs" hideLabel announce />
      <ul role="list" {...stylex.props(styles.list)}>
        {items.map(item => <li key={item.id}><ChecklistRow item={item} /></li>)}
      </ul>
    </>}
  </div>
}

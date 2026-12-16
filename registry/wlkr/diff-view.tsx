"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type DiffLine = { type: "same" | "add" | "remove"; text: string; oldLine?: number; newLine?: number }

export type DiffViewProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "title" | "style"> & {
  before: string
  after: string
  /** File name shown in the header. */
  title?: React.ReactNode
  /** Unchanged lines kept around each change before the rest collapse. */
  context?: number
  lineNumbers?: boolean
  /** Wrap long lines instead of scrolling sideways. */
  wrap?: boolean
  /** Where the diff sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

function toLines(text: string): string[] {
  if (text === "") return []
  const lines = text.replace(/\r\n?/g, "\n").split("\n")
  if (lines[lines.length - 1] === "") lines.pop()
  return lines
}

/** Line diff by longest common subsequence. Fine up to a few hundred lines each side. */
export function diffLines(before: string, after: string): DiffLine[] {
  const a = toLines(before)
  const b = toLines(after)
  const n = a.length
  const m = b.length
  const w = m + 1
  const dp = new Uint32Array((n + 1) * w)
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * w + j] = a[i] === b[j] ? dp[(i + 1) * w + j + 1] + 1 : Math.max(dp[(i + 1) * w + j], dp[i * w + j + 1])
    }
  }
  const out: DiffLine[] = []
  let i = 0
  let j = 0
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      out.push({ type: "same", text: a[i], oldLine: i + 1, newLine: j + 1 })
      i++
      j++
    } else if (j < m && (i >= n || dp[i * w + j + 1] >= dp[(i + 1) * w + j])) {
      out.push({ type: "add", text: b[j], newLine: j + 1 })
      j++
    } else {
      out.push({ type: "remove", text: a[i], oldLine: i + 1 })
      i++
    }
  }
  return out
}

type Segment = { kind: "lines"; lines: DiffLine[] } | { kind: "fold"; id: number; lines: DiffLine[] }

function segment(lines: DiffLine[], context: number): Segment[] {
  const out: Segment[] = []
  let k = 0
  while (k < lines.length) {
    if (lines[k].type !== "same") {
      const start = k
      while (k < lines.length && lines[k].type !== "same") k++
      out.push({ kind: "lines", lines: lines.slice(start, k) })
      continue
    }
    const start = k
    while (k < lines.length && lines[k].type === "same") k++
    const run = lines.slice(start, k)
    const head = start === 0 ? 0 : context
    const tail = k === lines.length ? 0 : context
    if (run.length > context * 2 && run.length - head - tail > 0) {
      if (head) out.push({ kind: "lines", lines: run.slice(0, head) })
      out.push({ kind: "fold", id: start, lines: run.slice(head, run.length - tail) })
      if (tail) out.push({ kind: "lines", lines: run.slice(run.length - tail) })
    } else out.push({ kind: "lines", lines: run })
  }
  return out
}

/** Values only DiffView has. DiffView keeps its own fallbacks, so it renders without the WLKR theme. Its colours and
 *  fonts are written in place in the styles, because StyleX's lint wants literals there: ink is
 *  var(--foreground, currentColor), muted text var(--muted-foreground, #6b6b6b), lines var(--border, currentColor),
 *  paper var(--background, #fff), green var(--brand, #33f282) and code var(--font-mono, ui-monospace, monospace). */
const local = {
  size: "13px",
  hairline: "1px",
  headGap: "12px",
  headPadBlock: "8px",
  headPadInline: "12px",
  countsGap: "10px",
  addGap: "5px",
  addMark: "6px",
  leading: 1.6,
  tab: 2,
  bar: "3px",
  numMin: "3ch",
  numPad: "6px",
  signPadStart: "4px",
  textPadEnd: "12px",
  moreGap: "8px",
  moreHeight: "28px",
  morePadBlock: "2px",
  morePadInline: "12px",
  ring: "2px",
  ringInset: "-2px",
  empty: "12px",
  open: ".24s",
}

const fadeIn = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })

const styles = stylex.create({
  root: {
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    borderWidth: local.hairline,
    borderStyle: "solid",
    borderColor: "var(--border, currentColor)",
    borderRadius: 0,
    backgroundColor: "var(--background, #fff)",
    color: "var(--foreground, currentColor)",
    fontSize: local.size,
  },
  head: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: local.headGap,
    paddingBlock: local.headPadBlock,
    paddingInline: local.headPadInline,
    borderBottomWidth: local.hairline,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--border, currentColor)",
    minWidth: 0,
  },
  title: {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontWeight: 500,
  },
  counts: {
    flex: "none",
    marginLeft: "auto",
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontVariantNumeric: "tabular-nums",
    display: "flex",
    gap: local.countsGap,
  },
  added: {
    display: "inline-flex",
    alignItems: "center",
    gap: local.addGap,
    "::before": {
      content: "''",
      width: local.addMark,
      height: local.addMark,
      backgroundColor: "var(--brand, #33f282)",
    },
  },
  removed: { color: "var(--muted-foreground, #6b6b6b)" },
  scroll: {
    overflowX: "auto",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  table: {
    borderCollapse: "collapse",
    minWidth: "100%",
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    lineHeight: local.leading,
    tabSize: local.tab,
  },
  cell: { padding: 0, verticalAlign: "top" },
  /** The first cell of every row carries the change bar. */
  bar: { borderLeftWidth: local.bar, borderLeftStyle: "solid", borderLeftColor: "transparent" },
  barAdd: { borderLeftColor: "var(--brand, #33f282)" },
  barRemove: { borderLeftColor: "var(--foreground, currentColor)" },
  num: {
    width: "1%",
    minWidth: local.numMin,
    paddingBlock: 0,
    paddingInline: local.numPad,
    textAlign: "right",
    color: "var(--muted-foreground, #6b6b6b)",
    userSelect: "none",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  sign: {
    width: "1%",
    paddingTop: 0,
    paddingRight: local.numPad,
    paddingBottom: 0,
    paddingLeft: local.signPadStart,
    userSelect: "none",
    textAlign: "center",
    whiteSpace: "pre",
  },
  text: { width: "100%", paddingRight: local.textPadEnd, whiteSpace: "pre" },
  wrap: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" },
  add: { backgroundColor: "color-mix(in srgb, var(--brand, #33f282) 14%, transparent)" },
  remove: {
    color: "var(--muted-foreground, #6b6b6b)",
    backgroundImage: "repeating-linear-gradient(135deg, color-mix(in srgb, var(--foreground, currentColor) 9%, transparent) 0 1px, transparent 1px 4px)",
  },
  opened: {
    animationName: { default: fadeIn, [media.reducedMotion]: "none" },
    animationDuration: local.open,
    animationTimingFunction: "steps(4, end)",
  },
  more: {
    display: "flex",
    alignItems: "center",
    gap: local.moreGap,
    width: "100%",
    minHeight: local.moreHeight,
    paddingBlock: local.morePadBlock,
    paddingInline: local.morePadInline,
    borderWidth: 0,
    borderStyle: "none",
    borderTopWidth: local.hairline,
    borderTopStyle: "dashed",
    borderTopColor: "color-mix(in srgb, var(--foreground, currentColor) 25%, transparent)",
    borderBottomWidth: local.hairline,
    borderBottomStyle: "dashed",
    borderBottomColor: "color-mix(in srgb, var(--foreground, currentColor) 25%, transparent)",
    borderRadius: 0,
    backgroundColor: {
      default: "color-mix(in srgb, var(--foreground, currentColor) 4%, transparent)",
      ":hover": "color-mix(in srgb, var(--foreground, currentColor) 8%, transparent)",
    },
    color: { default: "var(--muted-foreground, #6b6b6b)", ":hover": "var(--foreground, currentColor)" },
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    textAlign: "left",
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: null, ":focus-visible": local.ringInset },
  },
  empty: {
    padding: local.empty,
    color: "var(--muted-foreground, #6b6b6b)",
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
  },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
  },
})

/** A unified line diff: green bars for added lines, hatched ink for removed ones. */
export function DiffView({ before, after, title, context = 3, lineNumbers = true, wrap = false, className, xstyle, ...props }: DiffViewProps) {
  const id = React.useId()
  const ctx = Math.max(0, Math.floor(context))
  const lines = React.useMemo(() => diffLines(before, after), [before, after])
  const segments = React.useMemo(() => segment(lines, ctx), [lines, ctx])
  const [opened, setOpened] = React.useState<{ key: string; ids: number[] }>({ key: "", ids: [] })
  const key = `${before}\u0000${after}\u0000${ctx}`
  const openIds = opened.key === key ? opened.ids : []
  let added = 0
  let removed = 0
  for (const line of lines) {
    if (line.type === "add") added++
    else if (line.type === "remove") removed++
  }
  const cols = lineNumbers ? 4 : 2

  const row = (line: DiffLine, k: string, fresh?: boolean) => {
    const bar = [styles.bar, line.type === "add" && styles.barAdd, line.type === "remove" && styles.barRemove]
    return (
      <tr key={k} {...stylex.props(line.type === "add" && styles.add, line.type === "remove" && styles.remove, fresh && styles.opened)} data-type={line.type} data-opened={fresh ? "" : undefined}>
        {lineNumbers && <td {...stylex.props(styles.cell, styles.num, bar)}>{line.oldLine ?? ""}</td>}
        {lineNumbers && <td {...stylex.props(styles.cell, styles.num)}>{line.newLine ?? ""}</td>}
        <td {...stylex.props(styles.cell, styles.sign, !lineNumbers && bar)}>
          <span aria-hidden="true">{line.type === "add" ? "+" : line.type === "remove" ? "−" : " "}</span>
          {line.type !== "same" && <span {...stylex.props(styles.sr)}>{line.type === "add" ? "added" : "removed"}</span>}
        </td>
        <td {...stylex.props(styles.cell, styles.text, wrap && styles.wrap)}>{line.text === "" ? "​" : line.text}</td>
      </tr>
    )
  }
  const sx = stylex.props(styles.root, xstyle)

  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-wrap={wrap ? "" : undefined}>
      <div {...stylex.props(styles.head)}>
        {title ? <span {...stylex.props(styles.title)} id={`${id}-title`}>{title}</span> : null}
        <span {...stylex.props(styles.counts)}>
          <span {...stylex.props(styles.added)} data-k="add" aria-hidden="true">+{added}</span>
          <span {...stylex.props(styles.removed)} data-k="remove" aria-hidden="true">{"−"}{removed}</span>
          <span {...stylex.props(styles.sr)}>{added} added, {removed} removed</span>
        </span>
      </div>
      {lines.length === 0 ? (
        <div {...stylex.props(styles.empty)}>No lines</div>
      ) : (
        <div {...stylex.props(styles.scroll)} tabIndex={0} role="region" aria-labelledby={title ? `${id}-title` : `${id}-cap`}>
          <table {...stylex.props(styles.table)}>
            <caption {...stylex.props(styles.sr)} id={`${id}-cap`}>{title ? "Changes" : "Line diff"}: {added} added, {removed} removed</caption>
            <thead {...stylex.props(styles.sr)}>
              <tr>
                {lineNumbers && <th scope="col">Old line</th>}
                {lineNumbers && <th scope="col">New line</th>}
                <th scope="col">Change</th>
                <th scope="col">Text</th>
              </tr>
            </thead>
            <tbody>
              {segments.map(seg => {
                if (seg.kind === "lines") return seg.lines.map((line, n) => row(line, `${line.oldLine ?? "x"}-${line.newLine ?? "x"}-${n}`))
                if (openIds.includes(seg.id)) return seg.lines.map(line => row(line, `${line.oldLine}-${line.newLine}`, true))
                const count = seg.lines.length
                return (
                  <tr key={`fold-${seg.id}`}>
                    <td colSpan={cols} {...stylex.props(styles.cell, styles.bar)}>
                      <button
                        type="button"
                        {...stylex.props(styles.more)}
                        aria-label={`Show ${count} unchanged line${count === 1 ? "" : "s"}, ${seg.lines[0].newLine} to ${seg.lines[count - 1].newLine}`}
                        onClick={() => setOpened({ key, ids: [...openIds, seg.id] })}
                      >
                        <span aria-hidden="true">{"⋯"}</span>
                        {count} unchanged line{count === 1 ? "" : "s"}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

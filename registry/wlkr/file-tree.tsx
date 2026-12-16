"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media, radius } from "./tokens.stylex"

export type FileTreeNode = {
  name: string
  /** Present, even empty, makes the node a folder. */
  children?: FileTreeNode[]
  /** Defaults to the path of names joined by "/". */
  id?: string
}

export type FileTreeProps = Omit<React.ComponentPropsWithoutRef<"div">, "role" | "children" | "onSelect" | "aria-label" | "style"> & {
  items: FileTreeNode[]
  /** Controlled selected id. Pair with `onSelect`. */
  selected?: string
  onSelect?: (id: string, node: FileTreeNode) => void
  defaultSelected?: string
  /** Controlled open folder ids. Pair with `onExpandedChange`. */
  expanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Uncontrolled open folders. Defaults to the top-level folders. */
  defaultExpanded?: string[] | "all"
  /** Accessible name of the tree. */
  label: string
  /** How the selected row shows: "ink" inverts it, "wash" gives it a quiet fill with rounded rows, for a tree beside a code view. */
  selection?: "ink" | "wash"
  /** Where the tree sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Row = { id: string; node: FileTreeNode; level: number; parent: string | null; folder: boolean; size: number; index: number; visible: boolean }

/** Values only FileTree has. FileTree keeps its own fallbacks, so it renders without the WLKR theme. Its colours are
 *  written in place in the styles, because StyleX's lint wants literals there: ink is var(--foreground, currentColor),
 *  the hover wash var(--muted, #f3f3f3), guides var(--border, #dedede), the selected row paper var(--background, #fff)
 *  on var(--foreground, #010101), the dot var(--brand, #33f282) and the focus ring var(--ring, currentColor). */
const local = {
  size: "14px",
  gap: "8px",
  row: "32px",
  rowTouch: "44px",
  padEnd: "8px",
  /** Left padding is 8px plus 16px per level; guides sit 13px in, then every 16px. */
  indent: 8,
  step: 16,
  guideAt: 13,
  hairline: "1px",
  icon: "12px",
  turn: "180ms",
  open: "200ms",
  openEase: "cubic-bezier(.2,.7,.2,1)",
}

/** Keeps a folder's contents clipped while it slides open, then lets focus rings show. */
const reveal = stylex.keyframes({ from: { overflow: "hidden" }, to: { overflow: "hidden" } })

const styles = stylex.create({
  root: { minWidth: 0, fontSize: local.size, lineHeight: 1, color: "var(--foreground, currentColor)" },
  list: { margin: 0, padding: 0, listStyle: "none" },
  /** The item takes focus, its own row shows the ring. Each item sets the ring for its row only, so nested rows
   *  inside a focused folder stay plain. */
  item: {
    outlineStyle: "none",
    "--wlkr-file-tree-ring": { default: "none", ":focus-visible": "2px solid var(--ring, currentColor)" },
    "--wlkr-file-tree-ring-gap": { default: "0px", ":focus-visible": "3px" },
  },
  row: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: local.gap,
    height: { default: local.row, [media.coarse]: local.rowTouch },
    paddingTop: 0,
    paddingRight: local.padEnd,
    paddingBottom: 0,
    borderRadius: 0,
    cursor: "pointer",
    whiteSpace: "nowrap",
    WebkitTapHighlightColor: "transparent",
    backgroundColor: { default: null, "@media (hover: hover)": { default: null, ":hover": "var(--muted, #f3f3f3)" } },
    /** Set by the item, so only its own row shows the ring. */
    outline: "var(--wlkr-file-tree-ring)",
    // eslint-disable-next-line @stylexjs/valid-styles -- a length the item sets: valid CSS the rule's list does not cover
    outlineOffset: "var(--wlkr-file-tree-ring-gap)",
  },
  indent: (padding: string) => ({ paddingLeft: padding }),
  selected: { backgroundColor: "var(--foreground, #010101)", color: "var(--background, #fff)" },
  wash: { borderRadius: radius.md, backgroundColor: { default: null, [media.hover]: { default: null, ":hover": color.fillHover } } },
  washSelected: { backgroundColor: color.fillActive, color: color.contentPrimary },
  guide: { position: "absolute", top: 0, bottom: 0, width: local.hairline, backgroundColor: "var(--border, #dedede)" },
  guideAt: (left: string) => ({ left }),
  hidden: { opacity: 0 },
  icon: { flex: "none", display: "block", width: local.icon, height: local.icon },
  chevron: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.turn,
    transitionTimingFunction: "steps(3, end)",
  },
  turned: { transform: "rotate(90deg)" },
  dot: { fill: "var(--brand, #33f282)", opacity: 0 },
  shown: { opacity: 1 },
  name: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  folderName: { fontWeight: 500 },
  group: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "0fr",
    transitionProperty: { default: "grid-template-rows", [media.reducedMotion]: "none" },
    transitionDuration: local.open,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.openEase}`,
  },
  groupOpen: { gridTemplateRows: "1fr" },
  clip: { minHeight: 0, overflow: "hidden" },
  clipOpen: {
    overflow: "visible",
    animationName: { default: reveal, [media.reducedMotion]: "none" },
    animationDuration: local.open,
  },
})

/** Flattens the tree into rows, in display order, with path ids and visibility. */
function flatten(items: FileTreeNode[], open: Set<string>) {
  const rows: Row[] = []
  const walk = (nodes: FileTreeNode[], level: number, parent: string | null, path: string, visible: boolean) => {
    nodes.forEach((node, index) => {
      const id = node.id ?? (path ? `${path}/${node.name}` : node.name)
      const folder = Array.isArray(node.children)
      rows.push({ id, node, level, parent, folder, size: nodes.length, index, visible })
      if (folder) walk(node.children ?? [], level + 1, id, path ? `${path}/${node.name}` : node.name, visible && open.has(id))
    })
  }
  walk(Array.isArray(items) ? items : [], 1, null, "", true)
  return rows
}

/** A file tree with stepped pixel chevrons, sliding folders and the full WAI-ARIA tree keyboard. */
export function FileTree({ items, selected, onSelect, defaultSelected, expanded, onExpandedChange, defaultExpanded, label, selection = "ink", className, xstyle, onKeyDown, ...props }: FileTreeProps) {
  const [internalOpen, setInternalOpen] = React.useState<string[]>(() => {
    const all = flatten(items, new Set()).filter(row => row.folder)
    return defaultExpanded === "all" ? all.map(row => row.id) : Array.isArray(defaultExpanded) ? defaultExpanded : all.filter(row => row.level === 1).map(row => row.id)
  })
  const [internalSelected, setInternalSelected] = React.useState(defaultSelected)
  const [focusId, setFocusId] = React.useState<string | null>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const rowRefs = React.useRef(new Map<string, HTMLLIElement>())

  const openIds = Array.isArray(expanded) ? expanded : internalOpen
  const open = React.useMemo(() => new Set(openIds), [openIds])
  const rows = React.useMemo(() => flatten(items, open), [items, open])
  const visible = rows.filter(row => row.visible)
  const current = selected !== undefined ? selected : internalSelected
  const tabbable = visible.find(row => row.id === focusId) ?? visible.find(row => row.id === current) ?? visible[0]
  const children = new Map<string | null, Row[]>()
  rows.forEach(row => { const siblings = children.get(row.parent); if (siblings) siblings.push(row); else children.set(row.parent, [row]) })

  function setOpen(next: string[]) {
    if (!Array.isArray(expanded)) setInternalOpen(next)
    onExpandedChange?.(next)
  }
  const toggle = (row: Row, to = !open.has(row.id)) => { if (to !== open.has(row.id)) setOpen(to ? [...openIds, row.id] : openIds.filter(id => id !== row.id)) }
  function choose(row: Row) {
    if (selected === undefined) setInternalSelected(row.id)
    onSelect?.(row.id, row.node)
  }
  function focus(row: Row | undefined) {
    if (!row) return
    setFocusId(row.id)
    rowRefs.current.get(row.id)?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    const at = visible.findIndex(row => row.id === focusId)
    const row = visible[at]
    if (!row) return
    const key = event.key
    if (key.length !== 1 || key === " " || key === "*") typed.current.text = ""
    if (key === "ArrowDown") focus(visible[at + 1])
    else if (key === "ArrowUp") focus(visible[at - 1])
    else if (key === "Home") focus(visible[0])
    else if (key === "End") focus(visible[visible.length - 1])
    else if (key === "ArrowRight") { if (row.folder) { if (!open.has(row.id)) toggle(row, true); else focus(children.get(row.id)?.[0]) } }
    else if (key === "ArrowLeft") { if (row.folder && open.has(row.id)) toggle(row, false); else focus(visible.find(item => item.id === row.parent)) }
    else if (key === "Enter" || key === " ") { if (row.folder) toggle(row); choose(row) }
    else if (key === "*") {
      const siblings = (children.get(row.parent) ?? []).filter(item => item.folder && !open.has(item.id)).map(item => item.id)
      if (siblings.length) setOpen([...openIds, ...siblings])
    } else if (key.length === 1 && key !== " ") {
      const now = event.timeStamp
      const text = (now - typed.current.at < 500 ? typed.current.text : "") + key.toLowerCase()
      typed.current = { text, at: now }
      const ordered = [...visible.slice(at + (text.length === 1 ? 1 : 0)), ...visible.slice(0, at + (text.length === 1 ? 1 : 0))]
      focus(ordered.find(item => item.node.name.toLowerCase().startsWith(text)))
    } else return
    event.preventDefault()
  }

  function renderLevel(parent: string | null): React.ReactNode {
    return (children.get(parent) ?? []).map(row => {
      const isOpen = row.folder && open.has(row.id)
      const isSelected = row.id === current
      const kids = children.get(row.id) ?? []
      return (
        <li
          key={row.id}
          ref={node => { if (node) rowRefs.current.set(row.id, node); else rowRefs.current.delete(row.id) }}
          role="treeitem"
          {...stylex.props(styles.item)}
          aria-label={row.node.name}
          aria-level={row.level}
          aria-setsize={row.size}
          aria-posinset={row.index + 1}
          aria-selected={isSelected}
          aria-expanded={row.folder ? isOpen : undefined}
          tabIndex={row.id === tabbable?.id ? 0 : -1}
          onFocus={event => { if (event.target === event.currentTarget) setFocusId(row.id) }}
        >
          <div {...stylex.props(styles.row, styles.indent(`${local.indent + (row.level - 1) * local.step}px`), selection === "wash" && styles.wash, isSelected && (selection === "wash" ? styles.washSelected : styles.selected))} title={row.node.name} onClick={() => { if (row.folder) toggle(row); choose(row) }}>
            {Array.from({ length: row.level - 1 }, (_, depth) => <span key={depth} {...stylex.props(styles.guide, styles.guideAt(`${local.guideAt + depth * local.step}px`), isSelected && styles.hidden)} aria-hidden="true" />)}
            {row.folder ? (
              <svg {...stylex.props(styles.icon, styles.chevron, isOpen && styles.turned)} viewBox="0 0 12 12" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
                <path d="M4 3h2v6H4zM6 5h2v2H6z" />
              </svg>
            ) : (
              <svg {...stylex.props(styles.icon)} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
                <rect x="2.5" y="1.5" width="7" height="9" fill="none" stroke="currentColor" />
                <rect {...stylex.props(styles.dot, isSelected && styles.shown)} x="4" y="4" width="4" height="4" />
              </svg>
            )}
            <span {...stylex.props(styles.name, row.folder && styles.folderName)}>{row.node.name}</span>
          </div>
          {row.folder && (
            <div {...stylex.props(styles.group, isOpen && styles.groupOpen)} inert={!isOpen}>
              <div {...stylex.props(styles.clip, isOpen && styles.clipOpen)}>{kids.length > 0 && <ul role="group" {...stylex.props(styles.list)}>{renderLevel(row.id)}</ul>}</div>
            </div>
          )}
        </li>
      )
    })
  }

  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} role="tree" aria-label={label} onKeyDown={handleKeyDown}>
      <ul {...stylex.props(styles.list)} role="none">{renderLevel(null)}</ul>
    </div>
  )
}

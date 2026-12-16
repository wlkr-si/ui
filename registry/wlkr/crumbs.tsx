"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media, text } from "./tokens.stylex"

export type CrumbItem = { label: string; href?: string }

export type CrumbLinkProps = { href: string; className: string; children: React.ReactNode }

export type CrumbsProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children" | "style"> & {
  items: CrumbItem[]
  /** Most items shown before the middle collapses into `…`. Minimum 2. */
  max?: number
  separator?: React.ReactNode
  /** Blinking block caret after the current page. */
  caret?: boolean
  /** Set false to use the page font at the small text size, for a trail that sits among other words. */
  mono?: boolean
  /** Render a router link instead of a plain anchor. */
  renderLink?: (item: CrumbItem, props: CrumbLinkProps) => React.ReactNode
  /** Where the trail sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Crumbs has. Crumbs keeps its own fallbacks, so it renders without the WLKR theme. Its colours and font
 *  are written in place in the styles, because StyleX's lint wants literals there: muted text is
 *  var(--muted-foreground, #6b6b6b), ink is var(--foreground, currentColor) and the caret is var(--brand, #33f282). */
const local = {
  size: ".875rem",
  leading: 1.5,
  gap: ".5em",
  separatorOpacity: 0.6,
  underline: "1px",
  underlineDrop: "-1px",
  underlineDraw: "240ms",
  focusRing: "2px",
  caretWidth: ".6em",
  caretHeight: "1.05em",
  caretGap: ".15em",
  morePad: ".15em",
  blink: "1.06s",
  reveal: "200ms",
}

const blink = stylex.keyframes({
  "0%": { opacity: 1 },
  "49.9%": { opacity: 1 },
  "50%": { opacity: 0 },
  "100%": { opacity: 0 },
})
const fadeIn = stylex.keyframes({ "0%": { opacity: 0 }, "100%": { opacity: 1 } })

const focusRing = {
  outlineWidth: { default: null, ":focus-visible": local.focusRing },
  outlineStyle: { default: null, ":focus-visible": "solid" },
  outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
  outlineOffset: { default: null, ":focus-visible": local.focusRing },
} as const

const styles = stylex.create({
  root: {
    maxWidth: "100%",
    color: "var(--muted-foreground, #6b6b6b)",
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontSize: local.size,
    lineHeight: local.leading,
  },
  sans: { fontFamily: "inherit", fontSize: text.sm },
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    rowGap: 0,
    columnGap: local.gap,
    minWidth: 0,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: local.gap,
    minWidth: 0,
    overflowWrap: "anywhere",
  },
  revealed: {
    animationName: { default: fadeIn, [media.reducedMotion]: "none" },
    animationDuration: local.reveal,
    animationTimingFunction: "steps(4, end)",
    animationFillMode: "both",
  },
  separator: { color: "var(--muted-foreground, #6b6b6b)", opacity: local.separatorOpacity, userSelect: "none" },
  link: {
    position: "relative",
    color: { default: "inherit", ":hover": "var(--foreground, currentColor)" },
    textDecoration: "none",
    borderRadius: 0,
    ...focusRing,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    "::after": {
      content: "''",
      position: "absolute",
      left: 0,
      right: 0,
      bottom: local.underlineDrop,
      height: local.underline,
      backgroundColor: "var(--foreground, currentColor)",
      transform: { default: "scaleX(0)", ":hover": "scaleX(1)", ":focus-visible": "scaleX(1)" },
      transformOrigin: "0 50%",
      transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
      transitionDuration: local.underlineDraw,
      transitionTimingFunction: "steps(6, end)",
    },
  },
  text: { color: "inherit" },
  current: { display: "inline-flex", alignItems: "baseline", color: "var(--foreground, currentColor)" },
  caret: {
    display: "inline-block",
    flex: "none",
    width: local.caretWidth,
    height: local.caretHeight,
    marginLeft: local.caretGap,
    alignSelf: "center",
    backgroundColor: "var(--brand, #33f282)",
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.blink,
    animationTimingFunction: "steps(1, end)",
    animationIterationCount: "infinite",
  },
  more: {
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    color: { default: "inherit", ":hover": "var(--foreground, currentColor)" },
    backgroundColor: { default: "transparent", ":hover": "color-mix(in srgb, var(--foreground, currentColor) 8%, transparent)" },
    backgroundImage: "none",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: 0,
    paddingBlock: 0,
    paddingInline: local.morePad,
    cursor: "pointer",
    ...focusRing,
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A file-path breadcrumb. Earlier segments link back; the current page carries a block caret. */
export function Crumbs({ items, max = 4, separator = "/", caret = true, mono = true, renderLink, className, xstyle, "aria-label": ariaLabel = "Breadcrumb", ...props }: CrumbsProps) {
  const [expanded, setExpanded] = React.useState(false)
  const listRef = React.useRef<HTMLOListElement>(null)
  const frame = React.useRef<number | null>(null)
  const id = React.useId()

  React.useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
  }, [])

  const limit = Math.max(2, Math.floor(max))
  const collapsible = items.length > limit
  const collapsed = collapsible && !expanded
  const tail = limit - 1
  const hiddenEnd = items.length - tail

  const expand = () => {
    setExpanded(true)
    frame.current = requestAnimationFrame(() => {
      frame.current = null
      const list = listRef.current
      const first = list?.querySelector<HTMLElement>("[data-revealed] a, [data-revealed] button") ?? list?.querySelector<HTMLElement>("a, button")
      first?.focus()
    })
  }

  const renderItem = (item: CrumbItem, index: number, revealed: boolean) => {
    const last = index === items.length - 1
    const linkProps: CrumbLinkProps | null = !last && item.href ? { href: item.href, className: stylex.props(styles.link).className ?? "", children: item.label } : null
    return (
      <li key={`${id}-${index}`} {...stylex.props(styles.item, revealed && styles.revealed)} data-index={index} data-revealed={revealed || undefined}>
        {index > 0 && <span {...stylex.props(styles.separator)} aria-hidden="true">{separator}</span>}
        {last ? (
          <span {...stylex.props(styles.current)} aria-current="page">
            {item.label}
            {caret && <span {...stylex.props(styles.caret)} aria-hidden="true" />}
          </span>
        ) : linkProps ? (
          renderLink ? renderLink(item, linkProps) : <a href={linkProps.href} className={linkProps.className}>{linkProps.children}</a>
        ) : (
          <span {...stylex.props(styles.text)}>{item.label}</span>
        )}
      </li>
    )
  }

  const hiddenCount = hiddenEnd - 1

  return (
    <nav {...props} aria-label={ariaLabel} {...withClass(stylex.props(styles.root, !mono && styles.sans, xstyle), className)}>
      <ol ref={listRef} {...stylex.props(styles.list)}>
        {collapsed ? (
          <>
            {renderItem(items[0], 0, false)}
            <li {...stylex.props(styles.item)}>
              <span {...stylex.props(styles.separator)} aria-hidden="true">{separator}</span>
              <button
                type="button"
                {...stylex.props(styles.more)}
                aria-expanded={false}
                aria-label={`Show ${hiddenCount} more ${hiddenCount === 1 ? "level" : "levels"}`}
                onClick={expand}
              >
                …
              </button>
            </li>
            {items.slice(hiddenEnd).map((item, i) => renderItem(item, hiddenEnd + i, false))}
          </>
        ) : (
          items.map((item, i) => renderItem(item, i, expanded && i > 0 && i < hiddenEnd))
        )}
      </ol>
    </nav>
  )
}

"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type CrumbItem = { label: string; href?: string }

export type CrumbLinkProps = { href: string; className: string; children: React.ReactNode }

export type CrumbsProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children" | "style"> & {
  items: CrumbItem[]
  /** Most items shown before the middle collapses into `…`. Minimum 2. */
  max?: number
  separator?: React.ReactNode
  /** Blinking block caret after the current page. */
  caret?: boolean
  /** Keeps the trail on one line and ends long labels in an ellipsis, for a header or toolbar. */
  truncate?: boolean
  /** Render a router link instead of a plain anchor. */
  renderLink?: (item: CrumbItem, props: CrumbLinkProps) => React.ReactNode
  /** Where the trail sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only Crumbs has. Everything else comes from the tokens. */
const local = {
  caretWidth: ".6em",
  caretHeight: "1.05em",
  blink: "1.06s",
}

const blink = stylex.keyframes({
  "0%": { opacity: 1 },
  "49.9%": { opacity: 1 },
  "50%": { opacity: 0 },
  "100%": { opacity: 0 },
})
const fadeIn = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })

const focusRing = {
  outlineWidth: { default: null, ":focus-visible": focus.width },
  outlineColor: { default: null, ":focus-visible": color.focusRing },
  outlineOffset: { default: null, ":focus-visible": focus.offset },
} as const

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    maxWidth: "100%",
    minWidth: 0,
    color: color.contentSecondary,
    fontFamily: "inherit",
    fontSize: text.md,
    lineHeight: 1.5,
    textAlign: "start",
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    rowGap: 0,
    /** shadcn's breadcrumb spacing either side of a separator: gap-1.5, and gap-2.5 on wider screens. */
    columnGap: { default: space["1_5"], [media.railUp]: space["2_5"] },
    minWidth: 0,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  item: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: { default: space["1_5"], [media.railUp]: space["2_5"] },
    minWidth: 0,
    overflowWrap: "anywhere",
  },
  revealed: {
    animationName: { default: fadeIn, [media.reducedMotion]: "none" },
    animationDuration: duration.base,
    animationTimingFunction: ease.out,
    animationFillMode: "both",
  },
  separator: {
    flex: "none",
    color: color.contentTertiary,
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still reads the prefixed name
    WebkitUserSelect: "none",
    userSelect: "none",
  },
  link: {
    position: "relative",
    minWidth: 0,
    borderRadius: radius.md,
    color: { default: "inherit", [media.hover]: { default: null, ":hover": color.contentPrimary } },
    textDecoration: "none",
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    ...focusRing,
    "::after": {
      content: "''",
      position: "absolute",
      left: 0,
      right: 0,
      bottom: `calc(-1 * ${control.border})`,
      height: control.border,
      backgroundColor: "currentColor",
      transform: { default: "scaleX(0)", ":focus-visible": "scaleX(1)", [media.hover]: { default: null, ":hover": "scaleX(1)" } },
      transformOrigin: "0 50%",
      transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
      transitionDuration: duration.base,
      transitionTimingFunction: ease.out,
    },
  },
  text: { minWidth: 0, color: "inherit" },
  current: {
    display: "inline-flex",
    alignItems: "baseline",
    minWidth: 0,
    color: color.contentPrimary,
    fontWeight: weight.medium,
  },
  caret: {
    display: "inline-block",
    flex: "none",
    alignSelf: "center",
    width: local.caretWidth,
    height: local.caretHeight,
    marginLeft: space["0_5"],
    backgroundColor: color.brand,
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.blink,
    animationTimingFunction: "steps(1, end)",
    animationIterationCount: "infinite",
  },
  more: {
    paddingBlock: 0,
    paddingInline: space[1],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.md,
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    backgroundImage: "none",
    color: { default: "inherit", [media.hover]: { default: null, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    transitionProperty: { default: "color, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineStyle: { default: null, ":focus-visible": "solid" },
    ...focusRing,
  },

  /** One line: the trail keeps its height and every level shrinks in proportion to its length, so each keeps a readable start. */
  listTruncate: { flexWrap: "nowrap", overflow: "hidden" },
  itemTruncate: { flex: "0 1 auto", overflow: "hidden", overflowWrap: "normal", whiteSpace: "nowrap" },
  ellipsis: { overflow: "hidden", textOverflow: "ellipsis" },
  currentTruncate: { overflow: "hidden" },
  /** Inside the clipped trail the focus ring is drawn inward, so it stays visible. */
  ringInset: { outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` } },
})

/** A path-like breadcrumb. Earlier segments link back; the current page can carry a block caret. */
export function Crumbs({ items, max = 4, separator = "/", caret = true, truncate = false, renderLink, className, xstyle, "aria-label": ariaLabel = "Breadcrumb", ...props }: CrumbsProps) {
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

  const itemStyle = (revealed: boolean) => stylex.props(styles.item, truncate && styles.itemTruncate, revealed && styles.revealed)
  const linkClass = stylex.props(styles.link, truncate && [styles.ellipsis, styles.ringInset]).className ?? ""

  const renderItem = (item: CrumbItem, index: number, revealed: boolean) => {
    const last = index === items.length - 1
    const linkProps: CrumbLinkProps | null = !last && item.href ? { href: item.href, className: linkClass, children: item.label } : null
    return (
      <li key={`${id}-${index}`} {...itemStyle(revealed)} data-index={index} data-revealed={revealed || undefined}>
        {index > 0 && <span {...stylex.props(styles.separator)} aria-hidden="true">{separator}</span>}
        {last ? (
          <span {...stylex.props(styles.current, truncate && styles.currentTruncate)} aria-current="page">
            <span {...stylex.props(truncate && styles.ellipsis)} title={truncate ? item.label : undefined}>{item.label}</span>
            {caret && <span {...stylex.props(styles.caret)} aria-hidden="true" />}
          </span>
        ) : linkProps ? (
          renderLink ? renderLink(item, linkProps) : <a href={linkProps.href} className={linkProps.className}>{linkProps.children}</a>
        ) : (
          <span {...stylex.props(styles.text, truncate && styles.ellipsis)}>{item.label}</span>
        )}
      </li>
    )
  }

  const hiddenCount = hiddenEnd - 1
  const sx = stylex.props(styles.root, xstyle)

  return (
    <nav {...props} aria-label={ariaLabel} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <ol ref={listRef} {...stylex.props(styles.list, truncate && styles.listTruncate)}>
        {collapsed ? (
          <>
            {renderItem(items[0], 0, false)}
            <li {...itemStyle(false)}>
              <span {...stylex.props(styles.separator)} aria-hidden="true">{separator}</span>
              <button
                type="button"
                {...stylex.props(styles.more, truncate && styles.ringInset)}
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

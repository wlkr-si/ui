"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, layout, media, press, radius, space, text, weight } from "./tokens.stylex"

export type StatusBarProps = Omit<React.ComponentProps<"footer">, "children" | "style"> & {
  /** The near side, usually a StatusDot with a few words. Give the StatusDot `truncate` so a long status ends in an ellipsis. */
  status?: React.ReactNode
  /** StatusBarLink items on the far side. */
  children?: React.ReactNode
  /** Quiet text after the links, such as a version. */
  meta?: React.ReactNode
  /** Names the link navigation. */
  label?: string
  /** Where the bar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type StatusBarLinkProps = Omit<React.ComponentProps<"a">, "style"> & {
  /** Where the link sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Status Bar has. Everything else comes from the tokens. */
const local = {
  /** The side padding. A frame such as AppShell can set --wlkr-status-bar-gutter to line the bar up with its own gutter. */
  gutter: `var(--wlkr-status-bar-gutter, ${space[3]})`,
  leading: 1.4,
  /** The end keeps at most this share of the bar, so the status keeps room to truncate and the links get a strip. */
  endMax: "70%",
  /** The meta gives up at most half the end, so a long version never leaves the links a sliver. */
  metaMax: "50%",
  /** How far the fade reaches in from an edge with links clipped beyond it. */
  fade: space[4],
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: space[4],
    width: "100%",
    minWidth: 0,
    minHeight: layout.statusbarH,
    paddingTop: 0,
    paddingInline: local.gutter,
    paddingBottom: "env(safe-area-inset-bottom)",
    backgroundColor: color.surfacePage,
    color: color.contentSecondary,
    fontFamily: "inherit",
    fontSize: text.xs,
    lineHeight: local.leading,
    textAlign: "start",
  },
  status: {
    display: "flex",
    flex: "0 1 auto",
    alignItems: "center",
    gap: space[2],
    minWidth: 0,
    minHeight: control.hXs,
  },
  statusText: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  end: {
    display: "flex",
    flex: "0 0 auto",
    alignItems: "center",
    columnGap: space[3],
    minWidth: 0,
    maxWidth: local.endMax,
  },
  /** The padding of the links hangs outside, so their text lines up with the edges of the bar. The strip scrolls sideways and
   *  fades whichever edge has links clipped beyond it. */
  links: {
    "--wlkr-status-bar-fade-left": "0px",
    "--wlkr-status-bar-fade-right": "0px",
    boxSizing: "border-box",
    display: "flex",
    flex: "0 1 auto",
    alignItems: "center",
    gap: space[1],
    minWidth: 0,
    marginInline: `calc(-1 * ${control.pxXs})`,
    overflowX: "auto",
    overscrollBehaviorX: "contain",
    scrollbarWidth: "none",
    // Opaque between the two fades; each fade is 0px until its edge has links clipped beyond it.
    maskImage: "linear-gradient(to right, transparent, black var(--wlkr-status-bar-fade-left), black calc(100% - var(--wlkr-status-bar-fade-right)), transparent)",
    "::-webkit-scrollbar": { display: "none" },
  },
  clipLeft: { "--wlkr-status-bar-fade-left": local.fade },
  clipRight: { "--wlkr-status-bar-fade-right": local.fade },
  meta: {
    flex: "0 1 auto",
    minWidth: 0,
    maxWidth: local.metaMax,
    overflow: "hidden",
    color: color.contentSecondary,
    fontVariantNumeric: "tabular-nums",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  /** A link is never wider than the strip. Pressing tints it; an open link (a Popover trigger) stays tinted. */
  link: {
    "--wlkr-icon-size": control.iconXs,
    boxSizing: "border-box",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    gap: control.gapXs,
    height: control.hXs,
    maxInlineSize: "100%",
    paddingBlock: 0,
    paddingInline: control.pxXs,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    color: { default: color.contentSecondary, ":active": color.contentPrimary, [media.hover]: { default: null, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    fontSize: control.textXs,
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    transitionProperty: { default: "color, background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  /** Open: the press tint holds, and hover and press no longer change it. */
  expanded: { backgroundColor: color.fillActive, color: color.contentPrimary },
  linkText: { minInlineSize: 0, overflow: "hidden", textOverflow: "ellipsis" },
})

/** A footer link. Without `href` it is a button, so it can open a Popover or Sheet. */
export function StatusBarLink({ className, xstyle, href, children, title, ...props }: StatusBarLinkProps) {
  const expanded = props["aria-expanded"] === true || props["aria-expanded"] === "true"
  const sx = stylex.props(styles.link, expanded && styles.expanded, xstyle)
  const classes = className ? `${sx.className ?? ""} ${className}` : sx.className
  const label = typeof children === "string" ? children : undefined
  const content = React.Children.map(children, child => typeof child === "string" ? <span {...stylex.props(styles.linkText)}>{child}</span> : child)
  if (href !== undefined) return <a {...props} {...sx} href={href} title={title ?? label} className={classes} data-wlkr-icons="">{content}</a>
  return <button {...props as unknown as React.ComponentProps<"button">} {...sx} type="button" title={title ?? label} className={classes} data-wlkr-icons="">{content}</button>
}

/** The links strip. It marks the edges that have links clipped beyond them, so the fade shows only where more can be scrolled to. */
function StatusBarLinks({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLElement>(null)
  const [clip, setClip] = React.useState({ left: false, right: false })

  React.useLayoutEffect(() => {
    const strip = ref.current
    if (!strip) return
    const update = () => {
      const hidden = strip.scrollWidth - strip.clientWidth
      // In right-to-left text scrollLeft starts at zero on the right and goes negative, so the left edge is the one that is hidden.
      const left = getComputedStyle(strip).direction === "rtl" ? strip.scrollLeft + hidden : strip.scrollLeft
      const next = { left: left > 1, right: hidden - left > 1 }
      setClip(clip => clip.left === next.left && clip.right === next.right ? clip : next)
    }
    const observer = new ResizeObserver(update)
    observer.observe(strip)
    Array.from(strip.children).forEach(child => observer.observe(child))
    update()
    strip.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      strip.removeEventListener("scroll", update)
    }
  }, [children])

  return <nav
    ref={ref}
    aria-label={label}
    {...stylex.props(styles.links, clip.left && styles.clipLeft, clip.right && styles.clipRight)}
    data-clip-left={clip.left ? "" : undefined}
    data-clip-right={clip.right ? "" : undefined}
  >{children}</nav>
}

/** The footer strip: a status on one side, links and a version on the other. It stays on one line at every width: the status truncates, and the links scroll sideways. */
export function StatusBar({ status, children, meta, label = "Footer", className, xstyle, ...props }: StatusBarProps) {
  const sx = stylex.props(styles.root, xstyle)
  return <footer {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <div {...stylex.props(styles.status)}><span {...stylex.props(styles.statusText)}>{status}</span></div>
    {(children || meta) && <div {...stylex.props(styles.end)}>
      {children && <StatusBarLinks label={label}>{children}</StatusBarLinks>}
      {meta && <span {...stylex.props(styles.meta)} title={typeof meta === "string" ? meta : undefined}>{meta}</span>}
    </div>}
  </footer>
}

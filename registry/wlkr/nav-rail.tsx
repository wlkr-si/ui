"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { useAppShell } from "@/registry/wlkr/app-shell"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, layout, media, press, radius, space, weight } from "./tokens.stylex"

export type NavRailItem = {
  id: string
  label: string
  icon: React.ReactNode
  /** Renders a link. Without it the item is a button. */
  href?: string
}

export type NavRailLinkProps = Omit<React.ComponentProps<"a">, "children" | "style"> & {
  label: string
  icon: React.ReactNode
  current?: boolean
  /** Where the link sits in its layout: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type NavRailProps = Omit<React.ComponentProps<"nav">, "children" | "onSelect" | "style"> & {
  items: readonly NavRailItem[]
  /** The id of the section being shown. */
  current?: string
  onSelect?: (id: string, event: React.MouseEvent<HTMLAnchorElement>) => void
  /** Pinned to the bottom, for settings and help. Fill it with NavRailLink. */
  end?: React.ReactNode
  /** Names the navigation landmark. */
  label?: string
  /** Where the rail sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Nav Rail has. Everything else comes from the tokens. */
const local = {
  leading: 1.25,
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space[1],
    width: layout.railW,
    height: "100%",
    minHeight: 0,
    paddingBlock: space[3],
    paddingInline: 0,
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    backgroundColor: color.surfacePage,
    fontFamily: "inherit",
    scrollbarWidth: "none",
  },
  /** In AppShell's drawer the rail has room for names, so it reads as a list. */
  rootDrawer: {
    alignItems: "stretch",
    gap: space["0_5"],
    width: "auto",
    height: "auto",
    paddingBlock: `0 ${space[2]}`,
    marginBottom: space[2],
    overflowX: "visible",
    overflowY: "visible",
    backgroundColor: "transparent",
  },
  end: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space[1],
    marginTop: "auto",
    paddingTop: space[3],
  },
  endDrawer: { alignItems: "stretch", gap: space["0_5"], paddingTop: 0 },
  link: {
    boxSizing: "border-box",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    gap: control.gapLg,
    width: control.hLg,
    height: control.hLg,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: { default: color.contentSecondary, [media.hover]: { default: color.contentSecondary, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    fontSize: control.textLg,
    fontWeight: weight.medium,
    lineHeight: local.leading,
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
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  /** The current section, or an open popover or menu it triggers. Hover no longer changes it. */
  linkActive: { backgroundColor: color.fillActive, color: color.contentPrimary },
  linkDrawer: {
    justifyContent: "flex-start",
    width: "100%",
    paddingInline: control.pxSm,
    outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` },
  },
  icon: { "--wlkr-icon-size": control.iconLg, display: "inline-grid", flex: "none", placeItems: "center" },
  /** Named for screen readers; the tooltip shows the same words. */
  label: {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
  labelDrawer: {
    position: "static",
    width: "auto",
    height: "auto",
    minWidth: 0,
    clipPath: "none",
    textOverflow: "ellipsis",
  },
})

/** One rail target: an icon named by its tooltip. NavRail renders these for its items; use it directly in the end slot, also as a Popover or Menu trigger. */
export function NavRailLink({ label, icon, current = false, href, className, xstyle, ...props }: NavRailLinkProps) {
  const inDrawer = Boolean(useAppShell()?.inDrawer)
  const ariaCurrent = current ? "page" as const : props["aria-current"]
  const expanded = props["aria-expanded"] === true || props["aria-expanded"] === "true"
  const active = (ariaCurrent !== undefined && ariaCurrent !== null) || expanded
  const sx = stylex.props(styles.link, active && styles.linkActive, inDrawer && styles.linkDrawer, xstyle)
  const shared = {
    "data-app-shell-close": props["aria-haspopup"] ? undefined : true,
    ...props,
    ...sx,
    className: className ? `${sx.className ?? ""} ${className}` : sx.className,
    "aria-current": ariaCurrent,
  }
  const content = <>
    <span {...stylex.props(styles.icon)} data-wlkr-icons="" aria-hidden="true">{icon}</span>
    <span {...stylex.props(styles.label, inDrawer && styles.labelDrawer)}>{label}</span>
  </>
  const target = href !== undefined
    ? <a {...shared} href={href}>{content}</a>
    : <button {...shared as unknown as React.ComponentProps<"button">} type="button">{content}</button>
  // The drawer shows the name beside the icon, so a tooltip would only repeat it.
  return inDrawer ? target : <Tooltip label={label} side="right">{target}</Tooltip>
}

/** The narrow column of top-level sections: icon links with tooltips, one marked current, and an end slot. Inside AppShell's drawer it becomes a labelled list. */
export function NavRail({ items, current, onSelect, end, label = "Sections", className, xstyle, ...props }: NavRailProps) {
  const inDrawer = Boolean(useAppShell()?.inDrawer)
  const sx = stylex.props(styles.root, inDrawer && styles.rootDrawer, xstyle)
  return <nav {...props} {...sx} aria-label={label} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <TooltipProvider>
      {items.map(item => <NavRailLink
        key={item.id}
        label={item.label}
        icon={item.icon}
        href={item.href}
        current={item.id === current}
        onClick={event => onSelect?.(item.id, event)}
      />)}
      {end && <div {...stylex.props(styles.end, inDrawer && styles.endDrawer)}>{end}</div>}
    </TooltipProvider>
  </nav>
}

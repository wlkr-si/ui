"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ChevronDown } from "lucide-react"
import { useAppShell } from "@/registry/wlkr/app-shell"
import { Badge } from "@/registry/wlkr/badge"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, layout, media, press, radius, space, text, weight } from "./tokens.stylex"

export type SidebarItem = {
  id: string
  label: string
  icon?: React.ReactNode
  /** Renders a link. Without it the item is a button. */
  href?: string
  /** Shown as a badge at the end of the row. Zero is hidden. */
  count?: number
}

export type SidebarGroup = {
  id: string
  /** Groups without a label cannot collapse. */
  label?: string
  items: readonly SidebarItem[]
  collapsible?: boolean
  defaultOpen?: boolean
}

export type SidebarProps = Omit<React.ComponentProps<"nav">, "children" | "title" | "onSelect" | "style"> & {
  /** Names the section, shown above the pages and used as the landmark name. */
  title: string
  groups: readonly SidebarGroup[]
  /** The id of the page being shown. */
  current?: string
  onSelect?: (id: string, event: React.MouseEvent<HTMLElement>) => void
  /** Drops the column's width, padding and surface and quietens the title, for a list of pages set inside a card or a
   *  page. The rows keep their hit area and hang outside the column, so their icons line up with the text around them. */
  bare?: boolean
  /** Where the sidebar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Sidebar has. Everything else comes from the tokens. */
const local = {
  headingLeading: 1.4,
  itemLeading: 1.25,
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: space[3],
    width: layout.sidebarW,
    height: "100%",
    minHeight: 0,
    paddingBlock: space[3],
    paddingInline: space[2],
    overflowX: "hidden",
    overflowY: "auto",
    overscrollBehavior: "contain",
    backgroundColor: color.surfacePage,
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
  },
  /** In AppShell's drawer the sheet supplies the surface and edges. */
  rootDrawer: {
    width: "auto",
    height: "auto",
    paddingBlock: 0,
    paddingInline: 0,
    overflowX: "visible",
    overflowY: "visible",
    backgroundColor: "transparent",
  },
  rootBare: {
    width: "auto",
    height: "auto",
    marginInline: `calc(-1 * ${control.pxSm})`,
    paddingBlock: 0,
    paddingInline: 0,
    gap: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    backgroundColor: "transparent",
  },
  title: {
    flex: "none",
    margin: 0,
    paddingBlock: 0,
    paddingInline: control.pxSm,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: text.md,
    fontWeight: weight.semibold,
    lineHeight: control.hLg,
  },
  titleBare: { color: color.contentTertiary, fontSize: text.xs, fontWeight: weight.medium },
  group: { display: "flex", flex: "none", flexDirection: "column", gap: space["0_5"], minWidth: 0 },
  list: { display: "flex", flexDirection: "column", gap: space["0_5"], margin: 0, padding: 0, listStyle: "none" },
  hidden: { display: "none" },
  heading: { margin: 0, color: color.contentSecondary, fontSize: text.xs, fontWeight: weight.medium, lineHeight: local.headingLeading },
  /** The heading row, plain or as the toggle of a collapsible group. */
  label: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: control.gapSm,
    width: "100%",
    height: control.hSm,
    paddingBlock: 0,
    paddingInline: control.pxSm,
  },
  /** Long group names end in an ellipsis; the full name is in the title. */
  headingText: { flex: "0 1 auto", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  /** Every control answers a press the same way; touch has no hover, so the press also shows a fill. */
  toggle: {
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    color: { default: "inherit", [media.hover]: { default: null, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    fontSize: "inherit",
    fontStyle: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    textAlign: "start",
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
  chevron: {
    flex: "none",
    width: control.iconSm,
    height: control.iconSm,
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  /** A closed group's chevron points at its heading. */
  chevronClosed: { transform: "rotate(-90deg)" },
  item: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: control.gapLg,
    width: "100%",
    height: control.hMd,
    paddingBlock: 0,
    paddingInline: control.pxSm,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    color: { default: color.contentSecondary, [media.hover]: { default: null, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: local.itemLeading,
    textAlign: "start",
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
  /** The page being shown. Hover and press no longer change its fill. */
  itemCurrent: { backgroundColor: color.fillActive, color: color.contentPrimary },
  /** Rows grow for fingers in the drawer. */
  itemDrawer: { height: control.hLg },
  icon: { "--wlkr-icon-size": control.iconMd, display: "inline-grid", flex: "none", placeItems: "center" },
  text: { flex: "auto", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  /** The badge's own padding hangs into the row's, so its number sits nearer the edge. */
  count: { marginInlineEnd: `calc(-1 * ${space[1]})` },
})

function Group({ group, current, onSelect, inDrawer }: { group: SidebarGroup; inDrawer: boolean } & Pick<SidebarProps, "current" | "onSelect">) {
  const id = React.useId()
  const collapsible = Boolean(group.collapsible && group.label)
  const [open, setOpen] = React.useState(group.defaultOpen ?? true)

  return <div {...stylex.props(styles.group)}>
    {group.label && <h3 {...stylex.props(styles.heading)} id={`${id}-label`}>
      {collapsible
        ? <button type="button" {...stylex.props(styles.label, styles.toggle)} aria-expanded={open} aria-controls={`${id}-list`} onClick={() => setOpen(!open)}>
            <span {...stylex.props(styles.headingText)} title={group.label}>{group.label}</span>
            <ChevronDown aria-hidden="true" {...stylex.props(styles.chevron, !open && styles.chevronClosed)} />
          </button>
        : <span {...stylex.props(styles.label)}><span {...stylex.props(styles.headingText)} title={group.label}>{group.label}</span></span>}
    </h3>}
    <ul {...stylex.props(styles.list, collapsible && !open && styles.hidden)} id={`${id}-list`} aria-labelledby={group.label ? `${id}-label` : undefined} hidden={collapsible && !open}>
      {group.items.map(item => {
        const isCurrent = item.id === current
        const shared = {
          ...stylex.props(styles.item, isCurrent && styles.itemCurrent, inDrawer && styles.itemDrawer),
          title: item.label,
          "aria-current": isCurrent ? "page" as const : undefined,
          "data-app-shell-close": true,
          onClick: (event: React.MouseEvent<HTMLElement>) => onSelect?.(item.id, event),
        }
        const content = <>
          {item.icon && <span {...stylex.props(styles.icon)} data-wlkr-icons="" aria-hidden="true">{item.icon}</span>}
          <span {...stylex.props(styles.text)}>{item.label}</span>
          {Boolean(item.count) && <Badge variant="count" xstyle={styles.count}>{item.count!}</Badge>}
        </>
        return <li key={item.id}>
          {item.href !== undefined
            ? <a {...shared} href={item.href}>{content}</a>
            : <button {...shared} type="button">{content}</button>}
        </li>
      })}
    </ul>
  </div>
}

/** A titled list of pages in labelled groups, with icons, a current page and count badges. Groups can collapse. Inside AppShell's drawer its rows grow for fingers. */
export function Sidebar({ title, groups, current, onSelect, bare = false, className, xstyle, ...props }: SidebarProps) {
  const inDrawer = Boolean(useAppShell()?.inDrawer)
  const sx = stylex.props(styles.root, inDrawer && styles.rootDrawer, bare && styles.rootBare, xstyle)
  return <nav aria-label={title} {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <h2 {...stylex.props(styles.title, bare && styles.titleBare)}>{title}</h2>
    {groups.filter(group => group.items.length > 0).map(group => <Group key={group.id} group={group} current={current} onSelect={onSelect} inDrawer={inDrawer} />)}
  </nav>
}

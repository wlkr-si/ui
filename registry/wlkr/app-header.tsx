"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ChevronDown } from "lucide-react"
import { AppShellMenuButton } from "@/registry/wlkr/app-shell"
import { Avatar } from "@/registry/wlkr/avatar"
import { Badge } from "@/registry/wlkr/badge"
import { IconButton } from "@/registry/wlkr/icon-button"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, layout, media, press, radius, space, text, weight } from "./tokens.stylex"

export type AppHeaderHome = {
  /** The product or workspace name. */
  label: string
  href: string
  /** A small mark shown in a square before the name. */
  icon?: React.ReactNode
  onSelect?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

export type AppHeaderProps = Omit<React.ComponentProps<"header">, "children" | "style"> & {
  home: AppHeaderHome
  /** Where the reader is, usually Crumbs with `truncate`, after the home link. It gives way first when space runs short and hides on a phone. */
  trail?: React.ReactNode
  /** The centre slot, usually a search field, up to 360px wide. On a phone it takes its own row. A field that sets its own width, such as an inline CommandMenu, fills the slot when given `xstyle` with `width: "100%"`. */
  search?: React.ReactNode
  /** AppHeaderTool buttons. Arrow keys move between them. */
  tools?: React.ReactNode
  /** The far end, usually an AppHeaderAccount that opens a popover or menu. */
  account?: React.ReactNode
  toolsLabel?: string
  /** Where the header sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type AppHeaderToolProps = Omit<React.ComponentProps<"button">, "children" | "aria-label" | "style"> & {
  /** Names the button and fills its tooltip. */
  label: string
  /** The icon. */
  children: React.ReactNode
  /** Shows a dot. Pass a string such as "3 unread" to say more than "unread". */
  unread?: boolean | string
  /** Where the button sits in the toolbar: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type AppHeaderAccountProps = Omit<React.ComponentProps<"button">, "children" | "name" | "style"> & {
  name: string
  src?: string
  /** Where the button sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only App Header has. Everything else comes from the tokens. */
const local = {
  searchWidth: "360px",
  leading: 1.4,
  /** The account name stops here and ends in an ellipsis. */
  nameMax: "16ch",
}

/* The header is a size container. Container queries cannot read variables, so its two widths are written out: the
   sidebar break, where the account keeps only its avatar, and the rail break, where search takes its own row. */
const styles = stylex.create({
  root: {
    containerName: "wlkr-app-header",
    containerType: "inline-size",
    boxSizing: "border-box",
    width: "100%",
    minWidth: 0,
    paddingTop: "env(safe-area-inset-top)",
    backgroundColor: color.surfacePage,
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
  },
  bar: {
    boxSizing: "border-box",
    display: "grid",
    alignItems: "center",
    columnGap: space[3],
    gridTemplateColumns: {
      default: `minmax(max-content, 1fr) minmax(0, ${local.searchWidth}) minmax(max-content, 1fr)`,
      "@container wlkr-app-header (max-width: 640px)": "minmax(0, 1fr) auto",
    },
    gridTemplateAreas: { default: "\"start search end\"", "@container wlkr-app-header (max-width: 640px)": "\"start end\" \"search search\"" },
    gridTemplateRows: { default: null, "@container wlkr-app-header (max-width: 640px)": `calc(${layout.headerH} - ${control.border})` },
    minHeight: `calc(${layout.headerH} - ${control.border})`,
    paddingBlock: 0,
    paddingInline: { default: space[3], "@container wlkr-app-header (max-width: 640px)": layout.gutterSm },
  },
  /** With a trail the start may shrink: the trail gives way first, then the home name. */
  barTrail: {
    gridTemplateColumns: {
      default: `minmax(0, 1fr) minmax(0, ${local.searchWidth}) minmax(max-content, 1fr)`,
      "@container wlkr-app-header (max-width: 640px)": "minmax(0, 1fr) auto",
    },
  },
  barTrailAlone: {
    gridTemplateColumns: { default: "minmax(0, 1fr) 0 max-content", "@container wlkr-app-header (max-width: 640px)": "minmax(0, 1fr) auto" },
  },
  start: { gridArea: "start", display: "flex", alignItems: "center", gap: space[1], minWidth: 0 },
  /** The slash before it says the trail continues from the home link. Content passed in should allow `min-width: 0`, as Crumbs does. */
  trail: {
    display: { default: "flex", "@container wlkr-app-header (max-width: 640px)": "none" },
    flex: "0 1 auto",
    alignItems: "center",
    gap: space[2],
    minWidth: 0,
    marginInlineStart: space[1],
    color: color.contentSecondary,
    fontSize: text.md,
    "::before": { content: "'/'", flex: "none", color: color.contentTertiary },
  },
  /** A column, so the field an app passes in stretches to the width of the slot. A field with a width of its own keeps it: the app gives it `width: "100%"` through xstyle. */
  search: {
    gridArea: "search",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minWidth: 0,
    paddingBottom: { default: null, "@container wlkr-app-header (max-width: 640px)": space[3] },
  },
  end: { gridArea: "end", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: space[2], minWidth: 0 },
  tools: { display: "flex", alignItems: "center", gap: space[1] },
  /** After the toolbar, a short rule divides the tools from the account. */
  accountSlot: {
    display: "flex",
    alignItems: "center",
    gap: space[2],
    "::before": { content: "''", width: control.border, height: space[5], backgroundColor: color.borderDefault },
  },

  home: {
    display: "inline-flex",
    alignItems: "center",
    gap: space[2],
    minWidth: 0,
    borderRadius: radius.md,
    color: "inherit",
    textDecoration: "none",
    fontSize: text.lg,
    fontWeight: weight.semibold,
    lineHeight: local.leading,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  mark: {
    "--wlkr-icon-size": control.iconMd,
    boxSizing: "border-box",
    display: "inline-grid",
    flex: "none",
    placeItems: "center",
    width: control.hMd,
    height: control.hMd,
    borderRadius: radius.md,
    backgroundColor: color.fillSubtle,
  },
  /** Beside a trail the home link may shrink, but keeps at least half the start. */
  homeTrail: { flex: "0 1 auto", maxWidth: "50%" },
  name: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },

  /** Holds the unread dot in the corner of the tool, ringed in the page colour so it reads against the icon. */
  dot: {
    position: "absolute",
    top: space["1_5"],
    right: space["1_5"],
    display: "flex",
    borderRadius: radius.full,
    boxShadow: `0 0 0 ${space["0_5"]} ${color.surfacePage}`,
  },

  account: {
    boxSizing: "border-box",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: { default: null, "@container wlkr-app-header (max-width: 900px)": "center" },
    gap: control.gapLg,
    width: { default: null, "@container wlkr-app-header (max-width: 900px)": control.hMd },
    height: control.hMd,
    maxWidth: "100%",
    paddingTop: 0,
    paddingRight: { default: space[2], "@container wlkr-app-header (max-width: 900px)": 0 },
    paddingBottom: 0,
    paddingLeft: { default: space[1], "@container wlkr-app-header (max-width: 900px)": 0 },
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.full,
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    transitionProperty: { default: "background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  /** Open: the press tint holds, and hover no longer changes it. */
  accountOpen: { backgroundColor: color.fillActive },
  /** Once space is short the name and chevron leave the view but stay in the accessible name. */
  accountName: {
    maxWidth: local.nameMax,
    overflow: "hidden",
    textOverflow: "ellipsis",
    lineHeight: control.hXs,
    position: { default: null, "@container wlkr-app-header (max-width: 900px)": "absolute" },
    width: { default: null, "@container wlkr-app-header (max-width: 900px)": "1px" },
    height: { default: null, "@container wlkr-app-header (max-width: 900px)": "1px" },
    clipPath: { default: null, "@container wlkr-app-header (max-width: 900px)": "inset(50%)" },
  },
  chevron: {
    flex: "none",
    width: { default: control.iconSm, "@container wlkr-app-header (max-width: 900px)": "1px" },
    height: { default: control.iconSm, "@container wlkr-app-header (max-width: 900px)": "1px" },
    color: color.contentSecondary,
    position: { default: null, "@container wlkr-app-header (max-width: 900px)": "absolute" },
    overflow: { default: null, "@container wlkr-app-header (max-width: 900px)": "hidden" },
    clipPath: { default: null, "@container wlkr-app-header (max-width: 900px)": "inset(50%)" },
  },
})

/** An icon button for the header's toolbar, with a tooltip and an optional unread dot. It can be the trigger of a Popover or Menu. */
export function AppHeaderTool({ label, unread = false, children, className, xstyle, ...props }: AppHeaderToolProps) {
  const note = typeof unread === "string" ? unread : unread ? "unread" : ""
  return <Tooltip {...props} label={label} side="bottom">
    <IconButton variant="plain" aria-label={note ? `${label}, ${note}` : label} data-header-tool="" className={className} xstyle={xstyle}>
      {children}
      {unread && <span {...stylex.props(styles.dot)} aria-hidden="true"><Badge variant="dot" tone="brand" /></span>}
    </IconButton>
  </Tooltip>
}

/** The account button: an avatar and a name, or just the avatar once space is short. Use it as the trigger of a Popover or Menu. */
export function AppHeaderAccount({ name, src, className, xstyle, type = "button", ...props }: AppHeaderAccountProps) {
  const open = props["aria-expanded"] === true || props["aria-expanded"] === "true"
  const sx = stylex.props(styles.account, open && styles.accountOpen, xstyle)
  return <button {...props} {...sx} type={type} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <Avatar name={name} src={src} size="xs" aria-hidden="true" />
    <span {...stylex.props(styles.accountName)} title={name}>{name}</span>
    <ChevronDown aria-hidden="true" {...stylex.props(styles.chevron)} />
  </button>
}

function Toolbar({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const tools = () => [...ref.current?.querySelectorAll<HTMLButtonElement>("[data-header-tool]:not(:disabled)") ?? []]
  // One tab stop for the whole toolbar: the tool used last, or the first.
  const rove = (active?: EventTarget) => {
    const items = tools()
    const keep = items.find(item => item === active) ?? items.find(item => item.tabIndex === 0) ?? items[0]
    for (const item of items) item.tabIndex = item === keep ? 0 : -1
  }
  React.useLayoutEffect(() => rove())

  return <div
    ref={ref}
    role="toolbar"
    aria-label={label}
    {...stylex.props(styles.tools)}
    onFocus={event => rove(event.target)}
    onKeyDown={event => {
      const items = tools()
      const index = items.indexOf(event.target as HTMLButtonElement)
      if (index < 0) return
      const next = { ArrowLeft: index - 1 + items.length, ArrowRight: index + 1, Home: 0, End: items.length - 1 }[event.key]
      if (next === undefined) return
      event.preventDefault()
      items[next % items.length].focus()
    }}
  >{children}</div>
}

/** The application's top bar: home link, a centre slot for search, a toolbar of icon buttons and the account. Inside an AppShell it also carries the button that opens the navigation drawer. */
export function AppHeader({ home, trail, search, tools, account, toolsLabel = "Utilities", className, xstyle, ...props }: AppHeaderProps) {
  const sx = stylex.props(styles.root, xstyle)
  return <header {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <TooltipProvider>
      <div {...stylex.props(styles.bar, Boolean(trail) && (search ? styles.barTrail : styles.barTrailAlone))}>
        <div {...stylex.props(styles.start)}>
          <AppShellMenuButton />
          <a {...stylex.props(styles.home, Boolean(trail) && styles.homeTrail)} href={home.href} onClick={home.onSelect}>
            {home.icon && <span {...stylex.props(styles.mark)} data-wlkr-icons="" aria-hidden="true">{home.icon}</span>}
            <span {...stylex.props(styles.name)} title={home.label}>{home.label}</span>
          </a>
          {trail && <div {...stylex.props(styles.trail)}>{trail}</div>}
        </div>
        {search && <div {...stylex.props(styles.search)}>{search}</div>}
        <div {...stylex.props(styles.end)}>
          {tools && <Toolbar label={toolsLabel}>{tools}</Toolbar>}
          {account && <div {...stylex.props(tools ? styles.accountSlot : null)}>{account}</div>}
        </div>
      </div>
    </TooltipProvider>
  </header>
}

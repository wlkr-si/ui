"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Menu as MenuIcon, PanelLeft } from "lucide-react"
import { IconButton, type IconButtonProps } from "@/registry/wlkr/icon-button"
import { Sheet } from "@/registry/wlkr/sheet"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, layout, media, radius, shadow, space, weight, z } from "./tokens.stylex"

export type AppShellContextValue = {
  hasRail: boolean
  hasSidebar: boolean
  /** True for the copies of the rail and sidebar shown inside the navigation drawer. */
  inDrawer: boolean
  navigationOpen: boolean
  setNavigationOpen: (open: boolean) => void
  /** True when the sidebar can be hidden on wide screens. */
  collapsible: boolean
  /** Whether the sidebar shows in the row. Always true unless the frame is collapsible. */
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  /** True once the frame is too narrow for the sidebar and it lives in the drawer. */
  sidebarFolded: boolean
  /** The id of the sidebar region, for aria-controls. */
  sidebarId: string
}

export type AppShellProps = Omit<React.ComponentProps<"div">, "children" | "style"> & {
  /** The top bar, usually an AppHeader. */
  header?: React.ReactNode
  /** Top-level sections, usually a NavRail. */
  rail?: React.ReactNode
  /** Pages of the current section, usually a Sidebar. */
  sidebar?: React.ReactNode
  /** The right-hand column, usually a SidePanel. */
  panel?: React.ReactNode
  /** The bottom strip, usually a StatusBar. */
  statusBar?: React.ReactNode
  /** The main content. */
  children: React.ReactNode
  /** Removes the padding and gap around the main content, for rows that run edge to edge such as tabs. */
  flush?: boolean
  /** The frame's height: pixels, or any CSS length. It fills the window by default; give it a height to show a frame inside a page. */
  height?: number | string
  /** The id the skip link jumps to. */
  mainId?: string
  /** Use "div" when the page already has a main landmark, as in a preview. */
  mainAs?: "main" | "div"
  skipLabel?: string
  /** Names the drawer that holds the navigation on smaller screens. */
  navigationTitle?: string
  navigationOpen?: boolean
  onNavigationOpenChange?: (open: boolean) => void
  /** Lets the menu button hide and show the sidebar on wide screens, not only open the drawer on narrow ones. */
  collapsible?: boolean
  /** Controls whether the sidebar shows in a collapsible frame. */
  sidebarOpen?: boolean
  defaultSidebarOpen?: boolean
  onSidebarOpenChange?: (open: boolean) => void
  /** Where the frame sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only App Shell has. Everything else comes from the tokens. */
const local = {
  height: "100dvh",
  drawerWidth: "288px",
}

/* The frame is a size container, so it folds by its own width, in a preview as on a page. Container queries cannot read
   variables, so the three layout breaks are written out: under the panel break the panel moves under the content, under
   the sidebar break the sidebar moves into the drawer, and under the rail break the rail joins it and the gutters tighten. */
const underPanel = "@container wlkr-app-shell (max-width: 1100px)"
const underSidebar = "@container wlkr-app-shell (max-width: 900px)"
const underRail = "@container wlkr-app-shell (max-width: 640px)"
/* The content's gutters follow shadcn's dashboard: 16px on narrow frames, 24px between blocks and above and below them
   from 768px (md:gap-6 md:py-6), and 24px at the sides from 1024px (lg:px-6). */
const narrowGaps = "@container wlkr-app-shell (max-width: 767px)"
const narrowSides = "@container wlkr-app-shell (max-width: 1023px)"

const styles = stylex.create({
  root: {
    containerName: "wlkr-app-shell",
    containerType: "inline-size",
    boxSizing: "border-box",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    width: "100%",
    minWidth: 0,
    height: local.height,
    // Room for a notch in landscape.
    paddingLeft: "env(safe-area-inset-left)",
    paddingRight: "env(safe-area-inset-right)",
    backgroundColor: color.surfacePage,
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
    // No grey flash on tap anywhere in the frame.
    WebkitTapHighlightColor: "transparent",
  },
  height: (height: string) => ({ height }),
  header: { position: "relative", flex: "none", zIndex: z.sticky },
  body: { display: "flex", flex: "1 1 0", minHeight: 0 },
  rail: { display: { default: "flex", [underRail]: "none" }, flex: "none", minHeight: 0 },
  sidebar: { display: { default: "flex", [underSidebar]: "none" }, flex: "none", minHeight: 0 },
  /** A collapsible sidebar folds its track to nothing, so the content slides over to take the room. */
  sidebarCollapsible: {
    display: { default: "grid", [underSidebar]: "none" },
    gridTemplateColumns: "minmax(0, 1fr)",
    transitionProperty: { default: "grid-template-columns", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  sidebarCollapsed: { gridTemplateColumns: "minmax(0, 0fr)" },
  /** The one track of a collapsible sidebar: it clips the sidebar as the track narrows. */
  sidebarTrack: { minWidth: 0, overflow: "hidden" },
  content: {
    display: { default: "grid", [underPanel]: "flex" },
    flexDirection: { default: null, [underPanel]: "column" },
    flex: "1 1 0",
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "minmax(0, 1fr)",
    minWidth: 0,
    minHeight: 0,
    overflow: { default: null, [underPanel]: "auto" },
    overscrollBehavior: { default: null, [underPanel]: "contain" },
  },
  contentPanel: { gridTemplateColumns: "minmax(0, 1fr) auto" },
  main: {
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    alignContent: "start",
    gap: { default: layout.gutter, [narrowGaps]: layout.gutterSm },
    flex: { default: null, [underPanel]: "1 0 auto" },
    minWidth: 0,
    minHeight: 0,
    margin: 0,
    paddingBlock: { default: layout.gutter, [narrowGaps]: layout.gutterSm },
    paddingInline: { default: layout.gutter, [narrowSides]: layout.gutterSm },
    overflow: { default: "auto", [underPanel]: "visible" },
    overscrollBehavior: "contain",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` },
  },
  /** Flush content has no padding, so a PageLayout inside brings the frame's own. */
  mainFlush: {
    "--wlkr-page-layout-inset": { default: layout.gutter, [narrowSides]: layout.gutterSm },
    "--wlkr-page-layout-inset-block": { default: layout.gutter, [narrowGaps]: layout.gutterSm },
    gap: 0,
    paddingBlock: 0,
    paddingInline: 0,
  },
  panel: { display: "flex", flexDirection: "column", flex: { default: null, [underPanel]: "none" }, minWidth: 0, minHeight: 0 },
  /** The status bar lines up with the content's gutter once the gutters tighten. */
  status: { "--wlkr-status-bar-gutter": { default: null, [underRail]: layout.gutterSm }, flex: "none" },

  /** Takes no room until it has focus. */
  skip: {
    position: "absolute",
    top: space[3],
    left: space[3],
    zIndex: z.modal,
    display: "inline-flex",
    alignItems: "center",
    width: { default: "1px", ":focus": "auto" },
    height: { default: "1px", ":focus": control.hMd },
    margin: { default: "-1px", ":focus": 0 },
    paddingBlock: 0,
    paddingInline: { default: 0, ":focus": control.pxMd },
    overflow: { default: "hidden", ":focus": "visible" },
    clipPath: { default: "inset(50%)", ":focus": "none" },
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    boxShadow: shadow.overlay,
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: 1,
    textDecoration: "none",
    whiteSpace: { default: "nowrap", ":focus": "normal" },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },

  /** The menu button shows once the frame is too narrow for the sidebar, or for the rail when there is no sidebar. */
  menu: { display: { default: "none", [underRail]: "contents" } },
  menuSidebar: { display: { default: "none", [underSidebar]: "contents" } },
  /** In a collapsible frame the button always shows: on wide screens it hides and shows the sidebar. */
  menuCollapsible: { display: "contents" },
  drawer: { width: `min(${local.drawerWidth}, 100vw - ${space[12]})` },
})

const AppShellContext = React.createContext<AppShellContextValue | null>(null)

/** The surrounding frame, or null outside one. */
export function useAppShell() {
  return React.useContext(AppShellContext)
}

export type AppShellMenuButtonProps = Omit<IconButtonProps, "aria-label" | "children"> & {
  label?: string
  /** Names the button while it hides and shows the sidebar in a collapsible frame. */
  sidebarLabel?: string
}

/** Opens the navigation drawer once the frame is too narrow for the sidebar or rail. In a collapsible frame it also hides and shows the sidebar on wide screens. It renders nothing outside a frame. AppHeader includes it. */
export function AppShellMenuButton({ label = "Open navigation", sidebarLabel = "Sidebar", onClick, ...props }: AppShellMenuButtonProps) {
  const shell = useAppShell()
  if (!shell || shell.inDrawer || (!shell.hasRail && !shell.hasSidebar)) return null
  // Wide and collapsible: a disclosure for the sidebar. Otherwise: the drawer's trigger.
  const toggles = shell.collapsible && shell.hasSidebar && !shell.sidebarFolded
  const show = shell.collapsible && shell.hasSidebar ? styles.menuCollapsible : shell.hasSidebar ? styles.menuSidebar : styles.menu
  return <span {...stylex.props(show)}>
    <IconButton
      variant="plain"
      {...props}
      aria-label={toggles ? sidebarLabel : label}
      aria-haspopup={toggles ? undefined : "dialog"}
      aria-expanded={toggles ? shell.sidebarOpen : shell.navigationOpen}
      aria-controls={toggles ? shell.sidebarId : undefined}
      onClick={event => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (toggles) return shell.setSidebarOpen(!shell.sidebarOpen)
        // Safari does not focus a pressed button, and the drawer returns focus to whatever had it.
        event.currentTarget.focus()
        shell.setNavigationOpen(true)
      }}
    >
      {toggles ? <PanelLeft aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
    </IconButton>
  </span>
}

function isHidden(node: HTMLElement | null) {
  return !node || node.getClientRects().length === 0
}

/** The app frame: header, rail, sidebar, main, side panel and status bar. Main scrolls and the rest stay put. As it narrows, the panel moves under main, then the sidebar and the rail move into a drawer. */
export function AppShell({
  header, rail, sidebar, panel, statusBar, children, flush = false, height, mainId, mainAs: Main = "main", skipLabel = "Skip to content",
  navigationTitle = "Menu", navigationOpen, onNavigationOpenChange,
  collapsible = false, sidebarOpen: sidebarOpenProp, defaultSidebarOpen = true, onSidebarOpenChange, className, xstyle, ref, ...props
}: AppShellProps) {
  const generatedId = React.useId()
  // A page has one main, so it gets a readable address; embedded frames need their own.
  const contentId = mainId ?? (Main === "main" ? "main-content" : `${generatedId}-main`)
  const [openState, setOpenState] = React.useState(false)
  const open = navigationOpen ?? openState
  const [railInDrawer, setRailInDrawer] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const railRegion = React.useRef<HTMLDivElement>(null)
  const sidebarRegion = React.useRef<HTMLDivElement>(null)
  const drawerBody = React.useRef<HTMLDivElement>(null)
  const hasRail = Boolean(rail)
  const hasSidebar = Boolean(sidebar)
  const sidebarId = `${generatedId}-sidebar`
  const [sidebarOpenState, setSidebarOpenState] = React.useState(defaultSidebarOpen)
  const sidebarOpen = !collapsible || (sidebarOpenProp ?? sidebarOpenState)
  const [sidebarFolded, setSidebarFolded] = React.useState(false)

  const setSidebarOpen = React.useCallback((next: boolean) => {
    setSidebarOpenState(next)
    onSidebarOpenChange?.(next)
  }, [onSidebarOpenChange])

  // The menu button changes job at the sidebar break, so a collapsible frame watches its own width.
  React.useLayoutEffect(() => {
    const frame = root.current
    if (!collapsible || !hasSidebar || !frame) return
    const sync = () => setSidebarFolded(isHidden(sidebarRegion.current))
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [collapsible, hasSidebar])

  const setOpen = React.useCallback((next: boolean) => {
    setOpenState(next)
    onNavigationOpenChange?.(next)
  }, [onNavigationOpenChange])

  // The stylesheet decides what has folded away; the drawer reads the result and holds exactly that.
  React.useLayoutEffect(() => {
    const frame = root.current
    if (!open || !frame) return
    const sync = () => {
      const railGone = hasRail && isHidden(railRegion.current)
      const sidebarGone = hasSidebar && isHidden(sidebarRegion.current)
      setRailInDrawer(railGone)
      if (!railGone && !sidebarGone) setOpen(false)
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [open, hasRail, hasSidebar, setOpen])

  const shell = { hasRail, hasSidebar, inDrawer: false, navigationOpen: open, setNavigationOpen: setOpen, collapsible, sidebarOpen, setSidebarOpen, sidebarFolded, sidebarId }
  const sx = stylex.props(styles.root, height !== undefined && styles.height(typeof height === "number" ? `${height}px` : height), xstyle)

  return <AppShellContext.Provider value={shell}>
    <div
      {...props}
      {...sx}
      ref={node => {
        root.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-flush={flush || undefined}
    >
      <a {...stylex.props(styles.skip)} href={`#${contentId}`}>{skipLabel}</a>
      {header && <div {...stylex.props(styles.header)}>{header}</div>}
      <div {...stylex.props(styles.body)}>
        {rail && <div ref={railRegion} {...stylex.props(styles.rail)}>{rail}</div>}
        {sidebar && <div
          ref={sidebarRegion}
          id={sidebarId}
          {...stylex.props(styles.sidebar, collapsible && styles.sidebarCollapsible, !sidebarOpen && styles.sidebarCollapsed)}
          // A hidden sidebar leaves the tab order and the accessibility tree at once, while its track still folds away.
          inert={!sidebarOpen}
        >{collapsible ? <div {...stylex.props(styles.sidebarTrack)}>{sidebar}</div> : sidebar}</div>}
        <div {...stylex.props(styles.content, Boolean(panel) && styles.contentPanel)}>
          <Main id={contentId} {...stylex.props(styles.main, flush && styles.mainFlush)} tabIndex={-1}>{children}</Main>
          {panel && <div {...stylex.props(styles.panel)}>{panel}</div>}
        </div>
      </div>
      {statusBar && <div {...stylex.props(styles.status)}>{statusBar}</div>}
    </div>
    {(hasRail || hasSidebar) && <Sheet
      side="left"
      flush
      title={navigationTitle}
      open={open}
      onOpenChange={setOpen}
      xstyle={styles.drawer}
      // The dialog would skip links and land on a group toggle, so start on where the reader is.
      onOpenAutoFocus={event => {
        const target = drawerBody.current?.querySelector<HTMLElement>("[aria-current]") ?? drawerBody.current?.querySelector<HTMLElement>("a[href], button")
        if (!target) return
        event.preventDefault()
        target.focus()
      }}
    >
      <AppShellContext.Provider value={{ ...shell, inDrawer: true }}>
        {/* Following a destination closes the drawer; opening a group or a popover does not. */}
        <div ref={drawerBody} onClick={event => { if ((event.target as Element).closest("[data-app-shell-close]")) setOpen(false) }}>
          {railInDrawer && rail}
          {sidebar}
        </div>
      </AppShellContext.Provider>
    </Sheet>}
  </AppShellContext.Provider>
}

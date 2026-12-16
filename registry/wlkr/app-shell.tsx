"use client"

import * as React from "react"
import { Menu as MenuIcon, PanelLeft } from "lucide-react"
import { IconButton, type IconButtonProps } from "@/registry/wlkr/icon-button"
import { Sheet } from "@/registry/wlkr/sheet"
import { cn } from "@/lib/utils"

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

export type AppShellProps = Omit<React.ComponentProps<"div">, "children"> & {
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
}

const styles = `
.wlkr-app-shell {
  --wlkr-app-shell-height: 100dvh;
  box-sizing: border-box; position: relative; display: flex; flex-direction: column; overflow: hidden;
  width: 100%; min-width: 0; height: var(--wlkr-app-shell-height);
  background: var(--wlkr-surface-page); color: var(--wlkr-content-primary);
  font-family: inherit; text-align: start; container: wlkr-app-shell / inline-size;
  /* Touch: no grey flash on tap anywhere in the frame, and room for a notch in landscape. */
  -webkit-tap-highlight-color: transparent;
  padding-left: env(safe-area-inset-left); padding-right: env(safe-area-inset-right);
}
.wlkr-app-shell-header { position: relative; flex: none; z-index: var(--wlkr-z-sticky); }
.wlkr-app-shell-body { display: flex; flex: 1 1 0; min-height: 0; }
.wlkr-app-shell-rail, .wlkr-app-shell-sidebar { display: flex; flex: none; min-height: 0; }
/* A collapsible sidebar folds its track to nothing, so the content slides over to take the room. */
.wlkr-app-shell-sidebar[data-collapsible] { display: grid; grid-template-columns: minmax(0, 1fr); transition: grid-template-columns var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-app-shell-sidebar[data-collapsible] > * { min-width: 0; overflow: hidden; }
.wlkr-app-shell-sidebar[data-collapsed] { grid-template-columns: minmax(0, 0fr); }
.wlkr-app-shell-content { display: grid; flex: 1 1 0; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); min-width: 0; min-height: 0; }
.wlkr-app-shell-content[data-panel] { grid-template-columns: minmax(0, 1fr) auto; }
.wlkr-app-shell-main {
  box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--wlkr-layout-gutter);
  min-width: 0; min-height: 0; margin: 0; padding: var(--wlkr-layout-gutter); overflow: auto; overscroll-behavior: contain;
}
.wlkr-app-shell[data-flush] .wlkr-app-shell-main { gap: 0; padding: 0; }
/* A strip of tabs heading a flush frame is a region of its own: it stays put and takes a hairline. */
.wlkr-app-shell[data-flush] .wlkr-app-shell-main > .wlkr-tabs > .wlkr-tabs-bar {
  box-sizing: border-box; position: sticky; top: 0; z-index: var(--wlkr-z-raised);
  min-height: var(--wlkr-layout-header-h); padding-inline: var(--wlkr-space-3);
  background: var(--wlkr-surface-page);
}
.wlkr-app-shell[data-flush] .wlkr-app-shell-main > .wlkr-tabs > .wlkr-tabs-panel { margin: 0; }
.wlkr-app-shell[data-flush] .wlkr-app-shell-main > .wlkr-tabs > .wlkr-tabs-panel:focus-visible { outline-offset: calc(-1 * var(--wlkr-focus-width)); }
.wlkr-app-shell-main:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }
.wlkr-app-shell-panel { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.wlkr-app-shell-status { flex: none; }

.wlkr-app-shell-skip {
  position: absolute; top: var(--wlkr-space-3); left: var(--wlkr-space-3); z-index: var(--wlkr-z-modal);
  display: inline-flex; align-items: center; height: var(--wlkr-control-h-md); padding: 0 var(--wlkr-control-px-md);
  border: 0; border-radius: var(--wlkr-radius-md);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1; text-decoration: none;
}
.wlkr-app-shell-skip:not(:focus) { width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-app-shell-skip:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

.wlkr-icon-button.wlkr-app-shell-menu { display: none; }
.wlkr-icon-button.wlkr-app-shell-menu[data-collapsible] { display: inline-grid; }
.wlkr-sheet.wlkr-app-shell-drawer { --wlkr-app-shell-drawer-width: 288px; --wlkr-sheet-width: var(--wlkr-app-shell-drawer-width); }

@container wlkr-app-shell (max-width: 1100px) {
  .wlkr-app-shell-content, .wlkr-app-shell-content[data-panel] { display: flex; flex-direction: column; overflow: auto; overscroll-behavior: contain; }
  .wlkr-app-shell-main { flex: 1 0 auto; overflow: visible; }
  .wlkr-app-shell-panel { flex: none; }
  .wlkr-app-shell-panel > .wlkr-side-panel {
    width: auto; height: auto; overflow: visible; border-left: 0;
      }
}
@container wlkr-app-shell (max-width: 900px) {
  .wlkr-app-shell-sidebar, .wlkr-app-shell-sidebar[data-collapsible] { display: none; }
  .wlkr-icon-button.wlkr-app-shell-menu[data-needs=sidebar] { display: inline-grid; }
}
@container wlkr-app-shell (max-width: 640px) {
  .wlkr-app-shell-rail { display: none; }
  .wlkr-icon-button.wlkr-app-shell-menu { display: inline-grid; }
  .wlkr-app-shell-main { gap: var(--wlkr-layout-gutter-sm); padding: var(--wlkr-layout-gutter-sm); }
  .wlkr-app-shell-status > .wlkr-status-bar { padding-inline: var(--wlkr-layout-gutter-sm); }
  .wlkr-app-shell-panel > .wlkr-side-panel { gap: var(--wlkr-layout-gutter-sm); padding: var(--wlkr-layout-gutter-sm); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-app-shell-sidebar[data-collapsible] { transition: none; }
}
`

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
export function AppShellMenuButton({ label = "Open navigation", sidebarLabel = "Sidebar", className, onClick, ...props }: AppShellMenuButtonProps) {
  const shell = useAppShell()
  if (!shell || shell.inDrawer || (!shell.hasRail && !shell.hasSidebar)) return null
  // Wide and collapsible: a disclosure for the sidebar. Otherwise: the drawer's trigger.
  const toggles = shell.collapsible && shell.hasSidebar && !shell.sidebarFolded
  return <IconButton
    variant="plain"
    {...props}
    aria-label={toggles ? sidebarLabel : label}
    aria-haspopup={toggles ? undefined : "dialog"}
    aria-expanded={toggles ? shell.sidebarOpen : shell.navigationOpen}
    aria-controls={toggles ? shell.sidebarId : undefined}
    data-needs={shell.hasSidebar ? "sidebar" : "rail"}
    data-collapsible={shell.collapsible && shell.hasSidebar ? true : undefined}
    className={cn("wlkr-app-shell-menu", className)}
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
}

function isHidden(node: HTMLElement | null) {
  return !node || node.getClientRects().length === 0
}

/** The app frame: header, rail, sidebar, main, side panel and status bar. Main scrolls and the rest stay put. As it narrows, the panel moves under main, then the sidebar and the rail move into a drawer. */
export function AppShell({
  header, rail, sidebar, panel, statusBar, children, flush = false, mainId, mainAs: Main = "main", skipLabel = "Skip to content",
  navigationTitle = "Menu", navigationOpen, onNavigationOpenChange,
  collapsible = false, sidebarOpen: sidebarOpenProp, defaultSidebarOpen = true, onSidebarOpenChange, className, ref, ...props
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

  return <AppShellContext.Provider value={shell}>
    <style href="wlkr-app-shell" precedence="default">{styles}</style>
    <div
      {...props}
      ref={node => {
        root.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      className={cn("wlkr-app-shell", className)}
      data-flush={flush || undefined}
    >
      <a className="wlkr-app-shell-skip" href={`#${contentId}`}>{skipLabel}</a>
      {header && <div className="wlkr-app-shell-header">{header}</div>}
      <div className="wlkr-app-shell-body">
        {rail && <div ref={railRegion} className="wlkr-app-shell-rail">{rail}</div>}
        {sidebar && <div
          ref={sidebarRegion}
          id={sidebarId}
          className="wlkr-app-shell-sidebar"
          data-collapsible={collapsible || undefined}
          data-collapsed={sidebarOpen ? undefined : true}
          // A hidden sidebar leaves the tab order and the accessibility tree at once, while its track still folds away.
          inert={!sidebarOpen}
        >{collapsible ? <div>{sidebar}</div> : sidebar}</div>}
        <div className="wlkr-app-shell-content" data-panel={panel ? true : undefined}>
          <Main id={contentId} className="wlkr-app-shell-main" tabIndex={-1}>{children}</Main>
          {panel && <div className="wlkr-app-shell-panel">{panel}</div>}
        </div>
      </div>
      {statusBar && <div className="wlkr-app-shell-status">{statusBar}</div>}
    </div>
    {(hasRail || hasSidebar) && <Sheet
      side="left"
      flush
      title={navigationTitle}
      open={open}
      onOpenChange={setOpen}
      className="wlkr-app-shell-drawer"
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

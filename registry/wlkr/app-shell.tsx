"use client"

import * as React from "react"
import { Menu as MenuIcon } from "lucide-react"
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
  border-bottom: var(--wlkr-control-border) solid var(--wlkr-border-default); background: var(--wlkr-surface-page);
}
.wlkr-app-shell[data-flush] .wlkr-app-shell-main > .wlkr-tabs > .wlkr-tabs-panel { margin: 0; }
.wlkr-app-shell[data-flush] .wlkr-app-shell-main > .wlkr-tabs > .wlkr-tabs-panel:focus-visible { outline-offset: calc(-1 * var(--wlkr-focus-width)); }
.wlkr-app-shell-main:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }
.wlkr-app-shell-panel { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.wlkr-app-shell-status { flex: none; }

.wlkr-app-shell-skip {
  position: absolute; top: var(--wlkr-space-3); left: var(--wlkr-space-3); z-index: var(--wlkr-z-modal);
  display: inline-flex; align-items: center; height: var(--wlkr-control-h-md); padding: 0 var(--wlkr-control-px-md);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-md);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1; text-decoration: none;
}
.wlkr-app-shell-skip:not(:focus) { width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-app-shell-skip:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

.wlkr-icon-button.wlkr-app-shell-menu { display: none; }
.wlkr-sheet.wlkr-app-shell-drawer { --wlkr-app-shell-drawer-width: 288px; --wlkr-sheet-width: var(--wlkr-app-shell-drawer-width); }

@container wlkr-app-shell (max-width: 1100px) {
  .wlkr-app-shell-content, .wlkr-app-shell-content[data-panel] { display: flex; flex-direction: column; overflow: auto; overscroll-behavior: contain; }
  .wlkr-app-shell-main { flex: 1 0 auto; overflow: visible; }
  .wlkr-app-shell-panel { flex: none; }
  .wlkr-app-shell-panel > .wlkr-side-panel {
    width: auto; height: auto; overflow: visible; border-left: 0;
    border-top: var(--wlkr-control-border) solid var(--wlkr-border-default);
  }
}
@container wlkr-app-shell (max-width: 900px) {
  .wlkr-app-shell-sidebar { display: none; }
  .wlkr-icon-button.wlkr-app-shell-menu[data-needs=sidebar] { display: inline-grid; }
}
@container wlkr-app-shell (max-width: 640px) {
  .wlkr-app-shell-rail { display: none; }
  .wlkr-icon-button.wlkr-app-shell-menu { display: inline-grid; }
  .wlkr-app-shell-main { gap: var(--wlkr-layout-gutter-sm); padding: var(--wlkr-layout-gutter-sm); }
  .wlkr-app-shell-status > .wlkr-status-bar { padding-inline: var(--wlkr-layout-gutter-sm); }
  .wlkr-app-shell-panel > .wlkr-side-panel { gap: var(--wlkr-layout-gutter-sm); padding: var(--wlkr-layout-gutter-sm); }
}
`

const AppShellContext = React.createContext<AppShellContextValue | null>(null)

/** The surrounding frame, or null outside one. */
export function useAppShell() {
  return React.useContext(AppShellContext)
}

export type AppShellMenuButtonProps = Omit<IconButtonProps, "aria-label" | "children"> & { label?: string }

/** Opens the navigation drawer. It shows only once the frame is too narrow for the sidebar or rail, and renders nothing outside a frame. AppHeader includes it. */
export function AppShellMenuButton({ label = "Open navigation", className, onClick, ...props }: AppShellMenuButtonProps) {
  const shell = useAppShell()
  if (!shell || shell.inDrawer || (!shell.hasRail && !shell.hasSidebar)) return null
  return <IconButton
    variant="plain"
    {...props}
    aria-label={label}
    aria-haspopup="dialog"
    aria-expanded={shell.navigationOpen}
    data-needs={shell.hasSidebar ? "sidebar" : "rail"}
    className={cn("wlkr-app-shell-menu", className)}
    onClick={event => {
      onClick?.(event)
      if (event.defaultPrevented) return
      // Safari does not focus a pressed button, and the drawer returns focus to whatever had it.
      event.currentTarget.focus()
      shell.setNavigationOpen(true)
    }}
  >
    <MenuIcon aria-hidden="true" />
  </IconButton>
}

function isHidden(node: HTMLElement | null) {
  return !node || node.getClientRects().length === 0
}

/** The app frame: header, rail, sidebar, main, side panel and status bar. Main scrolls and the rest stay put. As it narrows, the panel moves under main, then the sidebar and the rail move into a drawer. */
export function AppShell({
  header, rail, sidebar, panel, statusBar, children, flush = false, mainId, mainAs: Main = "main", skipLabel = "Skip to content",
  navigationTitle = "Menu", navigationOpen, onNavigationOpenChange, className, ref, ...props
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

  const shell = { hasRail, hasSidebar, inDrawer: false, navigationOpen: open, setNavigationOpen: setOpen }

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
        {sidebar && <div ref={sidebarRegion} className="wlkr-app-shell-sidebar">{sidebar}</div>}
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

"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { AppShellMenuButton } from "@/registry/wlkr/app-shell"
import { Avatar } from "@/registry/wlkr/avatar"
import { Badge } from "@/registry/wlkr/badge"
import { IconButton } from "@/registry/wlkr/icon-button"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import { cn } from "@/lib/utils"

export type AppHeaderHome = {
  /** The product or workspace name. */
  label: string
  href: string
  /** A small mark shown in a square before the name. */
  icon?: React.ReactNode
  onSelect?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

export type AppHeaderProps = Omit<React.ComponentProps<"header">, "children"> & {
  home: AppHeaderHome
  /** Where the reader is, usually Crumbs with `truncate`, after the home link. It gives way first when space runs short and hides on a phone. */
  trail?: React.ReactNode
  /** The centre slot, usually a search field. On a phone it takes its own row. */
  search?: React.ReactNode
  /** AppHeaderTool buttons. Arrow keys move between them. */
  tools?: React.ReactNode
  /** The far end, usually an AppHeaderAccount that opens a popover or menu. */
  account?: React.ReactNode
  toolsLabel?: string
}

export type AppHeaderToolProps = Omit<React.ComponentProps<"button">, "children" | "aria-label"> & {
  /** Names the button and fills its tooltip. */
  label: string
  /** The icon. */
  children: React.ReactNode
  /** Shows a dot. Pass a string such as "3 unread" to say more than "unread". */
  unread?: boolean | string
}

export type AppHeaderAccountProps = Omit<React.ComponentProps<"button">, "children" | "name"> & {
  name: string
  src?: string
}

const styles = `
.wlkr-app-header {
  --wlkr-app-header-search-width: 360px;
  box-sizing: border-box; width: 100%; min-width: 0; padding-top: env(safe-area-inset-top);
    background: var(--wlkr-surface-page); color: var(--wlkr-content-primary);
  font-family: inherit; text-align: start; container: wlkr-app-header / inline-size;
}
.wlkr-app-header-bar {
  box-sizing: border-box; display: grid; align-items: center; column-gap: var(--wlkr-space-3);
  grid-template-columns: minmax(max-content, 1fr) minmax(0, var(--wlkr-app-header-search-width)) minmax(max-content, 1fr);
  grid-template-areas: "start search end";
  min-height: calc(var(--wlkr-layout-header-h) - var(--wlkr-control-border)); padding: 0 var(--wlkr-space-3);
}
.wlkr-app-header-start { grid-area: start; display: flex; align-items: center; gap: var(--wlkr-space-1); min-width: 0; }
/* With a trail the start may shrink: the trail gives way first, then the home name. */
.wlkr-app-header-bar[data-trail] { grid-template-columns: minmax(0, 1fr) minmax(0, var(--wlkr-app-header-search-width)) minmax(max-content, 1fr); }
.wlkr-app-header-bar[data-trail]:not(:has(.wlkr-app-header-search)) { grid-template-columns: minmax(0, 1fr) 0 max-content; }
.wlkr-app-header-bar[data-trail] .wlkr-app-header-home { flex: 0 1 auto; max-width: 50%; }
.wlkr-app-header-trail { display: flex; flex: 0 1 auto; align-items: center; gap: var(--wlkr-space-2); min-width: 0; margin-inline-start: var(--wlkr-space-1); color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-sm); }
.wlkr-app-header-trail::before { content: "/"; flex: none; color: var(--wlkr-content-tertiary); }
.wlkr-app-header-trail > * { min-width: 0; }
.wlkr-app-header-search { grid-area: search; display: flex; justify-content: center; min-width: 0; }
.wlkr-app-header .wlkr-app-header-search > * { width: 100%; max-width: 100%; }
.wlkr-app-header-end { grid-area: end; display: flex; align-items: center; justify-content: flex-end; gap: var(--wlkr-space-2); min-width: 0; }
.wlkr-app-header-tools { display: flex; align-items: center; gap: var(--wlkr-space-1); }
.wlkr-app-header-tools + .wlkr-app-header-account-slot { display: flex; align-items: center; gap: var(--wlkr-space-2); }
.wlkr-app-header-tools + .wlkr-app-header-account-slot::before { content: ""; width: var(--wlkr-control-border); height: var(--wlkr-space-5); background: var(--wlkr-border-default); }

.wlkr-app-header-home {
  display: inline-flex; align-items: center; gap: var(--wlkr-space-2); min-width: 0;
  border-radius: var(--wlkr-radius-md); color: inherit; text-decoration: none;
  font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: 1.4;
}
.wlkr-app-header-mark {
  box-sizing: border-box; display: inline-grid; flex: none; place-items: center;
  width: var(--wlkr-control-h-md); height: var(--wlkr-control-h-md);
  border-radius: var(--wlkr-radius-md); background: var(--wlkr-fill-subtle);
}
.wlkr-app-header-mark svg { width: var(--wlkr-control-icon-md); height: var(--wlkr-control-icon-md); }
.wlkr-app-header-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.wlkr-icon-button > .wlkr-app-header-dot { position: absolute; top: var(--wlkr-space-1_5); right: var(--wlkr-space-1_5); box-shadow: 0 0 0 var(--wlkr-space-0_5) var(--wlkr-surface-page); }

.wlkr-app-header-account {
  box-sizing: border-box; display: inline-flex; flex: none; align-items: center; gap: var(--wlkr-control-gap-lg);
  height: var(--wlkr-control-h-md); max-width: 100%; padding: 0 var(--wlkr-space-2) 0 var(--wlkr-space-1);
  border: 0; border-radius: var(--wlkr-radius-full); background: transparent; color: var(--wlkr-content-primary);
  font-family: inherit; font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1;
  white-space: nowrap; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-app-header-account-name { max-width: 16ch; overflow: hidden; text-overflow: ellipsis; line-height: var(--wlkr-control-h-xs); }
.wlkr-app-header-account > svg { flex: none; width: var(--wlkr-control-icon-sm); height: var(--wlkr-control-icon-sm); color: var(--wlkr-content-secondary); }
.wlkr-app-header-account[aria-expanded=true] { background: var(--wlkr-fill-active); }
.wlkr-app-header-account:active { transform: scale(var(--wlkr-press-scale)); }
:is(.wlkr-app-header-home, .wlkr-app-header-account):focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

@media (hover: hover) and (pointer: fine) {
  .wlkr-app-header-account:not([aria-expanded=true]):hover { background: var(--wlkr-fill-hover); }
}
@container wlkr-app-header (max-width: 900px) {
  .wlkr-app-header-account { justify-content: center; width: var(--wlkr-control-h-md); padding: 0; }
  .wlkr-app-header-account-name, .wlkr-app-header-account > svg { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
@container wlkr-app-header (max-width: 640px) {
  .wlkr-app-header-bar { grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "start end" "search search"; grid-template-rows: calc(var(--wlkr-layout-header-h) - var(--wlkr-control-border)); padding-inline: var(--wlkr-layout-gutter-sm); }
  .wlkr-app-header-search { padding-bottom: var(--wlkr-space-3); }
  .wlkr-app-header-bar[data-trail], .wlkr-app-header-bar[data-trail]:not(:has(.wlkr-app-header-search)) { grid-template-columns: minmax(0, 1fr) auto; }
  .wlkr-app-header-trail { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-app-header-account { transition: none; }
  .wlkr-app-header-account:active { transform: none; }
}
`

/** An icon button for the header's toolbar, with a tooltip and an optional unread dot. It can be the trigger of a Popover or Menu. */
export function AppHeaderTool({ label, unread = false, children, className, ...props }: AppHeaderToolProps) {
  const note = typeof unread === "string" ? unread : unread ? "unread" : ""
  return <Tooltip {...props} label={label} side="bottom">
    <IconButton variant="plain" aria-label={note ? `${label}, ${note}` : label} data-header-tool="" className={cn("wlkr-app-header-tool", className)}>
      {children}
      {unread && <Badge variant="dot" tone="brand" className="wlkr-app-header-dot" />}
    </IconButton>
  </Tooltip>
}

/** The account button: an avatar and a name, or just the avatar once space is short. Use it as the trigger of a Popover or Menu. */
export function AppHeaderAccount({ name, src, className, type = "button", ...props }: AppHeaderAccountProps) {
  return <button {...props} type={type} className={cn("wlkr-app-header-account", className)}>
    <Avatar name={name} src={src} size="xs" aria-hidden="true" />
    <span className="wlkr-app-header-account-name" title={name}>{name}</span>
    <ChevronDown aria-hidden="true" />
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
    className="wlkr-app-header-tools"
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
export function AppHeader({ home, trail, search, tools, account, toolsLabel = "Utilities", className, ...props }: AppHeaderProps) {
  return <>
    <style href="wlkr-app-header" precedence="default">{styles}</style>
    <header {...props} className={cn("wlkr-app-header", className)}>
      <TooltipProvider>
        <div className="wlkr-app-header-bar" data-trail={trail ? true : undefined}>
          <div className="wlkr-app-header-start">
            <AppShellMenuButton />
            <a className="wlkr-app-header-home" href={home.href} onClick={home.onSelect}>
              {home.icon && <span className="wlkr-app-header-mark" aria-hidden="true">{home.icon}</span>}
              <span className="wlkr-app-header-name" title={home.label}>{home.label}</span>
            </a>
            {trail && <div className="wlkr-app-header-trail">{trail}</div>}
          </div>
          {search && <div className="wlkr-app-header-search">{search}</div>}
          <div className="wlkr-app-header-end">
            {tools && <Toolbar label={toolsLabel}>{tools}</Toolbar>}
            {account && <div className="wlkr-app-header-account-slot">{account}</div>}
          </div>
        </div>
      </TooltipProvider>
    </header>
  </>
}

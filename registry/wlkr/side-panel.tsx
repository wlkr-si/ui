import type * as React from "react"
import { cn } from "@/lib/utils"

export type SidePanelProps = React.ComponentProps<"aside">

const styles = `
.wlkr-side-panel {
  --wlkr-side-panel-card-min: 224px;
  box-sizing: border-box; display: grid; align-content: start; gap: var(--wlkr-layout-gutter);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--wlkr-side-panel-card-min)), 1fr));
  width: var(--wlkr-layout-panel-w); height: 100%; min-height: 0; padding: var(--wlkr-layout-gutter); overflow: hidden auto; overscroll-behavior: contain;
  border-left: var(--wlkr-control-border) solid var(--wlkr-border-default);
  background: var(--wlkr-surface-page); color: var(--wlkr-content-primary); font-family: inherit; text-align: start;
}
.wlkr-side-panel > * { min-width: 0; }
.wlkr-side-panel > .wlkr-card { padding: var(--wlkr-space-4); }
.wlkr-side-panel:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }
`

/** The right-hand column of stacked cards. Given more width, as when AppShell moves it under the content, the cards sit side by side. */
export function SidePanel({ className, children, "aria-label": label = "Side panel", ...props }: SidePanelProps) {
  return <>
    <style href="wlkr-side-panel" precedence="default">{styles}</style>
    <aside {...props} aria-label={label} className={cn("wlkr-side-panel", className)}>{children}</aside>
  </>
}

"use client"

import type * as React from "react"
import { Bell, CircleCheck, Info, OctagonAlert, TriangleAlert, X } from "lucide-react"
import { cn } from "@/lib/utils"

export type AlertTone = "neutral" | "info" | "success" | "warning" | "danger"
export type AlertProps = Omit<React.ComponentProps<"div">, "title"> & {
  tone?: AlertTone
  title?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
  onDismiss?: () => void
  dismissLabel?: string
}

const styles = `
.wlkr-alert {
  --wlkr-alert-rule: 2px;
  --wlkr-alert-leading: 1.45;
  --wlkr-alert-tone: var(--wlkr-content-secondary);
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--wlkr-space-3);
  inline-size: 100%;
  min-inline-size: 0;
  padding-block: var(--wlkr-space-3);
  padding-inline: calc(var(--wlkr-space-4) + var(--wlkr-alert-rule)) var(--wlkr-space-3);
  overflow: hidden;
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-lg);
  color: var(--wlkr-content-primary);
  font-family: inherit;
  font-size: var(--wlkr-text-sm);
  line-height: var(--wlkr-alert-leading);
  text-align: start;
}
/* The rule carries the tone along the leading edge; the icon repeats it so colour is never the only cue. */
.wlkr-alert::before {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  inline-size: var(--wlkr-alert-rule);
  background: var(--wlkr-alert-tone);
}
.wlkr-alert[data-tone=info] { --wlkr-alert-tone: var(--wlkr-brand); }
.wlkr-alert[data-tone=success] { --wlkr-alert-tone: var(--wlkr-success); }
.wlkr-alert[data-tone=warning] { --wlkr-alert-tone: var(--wlkr-warning); }
.wlkr-alert[data-tone=danger] { --wlkr-alert-tone: var(--wlkr-danger); }
.wlkr-alert-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  block-size: calc(var(--wlkr-text-sm) * var(--wlkr-alert-leading));
  color: var(--wlkr-alert-tone);
}
.wlkr-alert-icon svg { inline-size: var(--wlkr-control-icon-md); block-size: var(--wlkr-control-icon-md); }
.wlkr-alert-body { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }
.wlkr-alert-title { color: var(--wlkr-content-primary); font-weight: var(--wlkr-weight-medium); }
.wlkr-alert-description { color: var(--wlkr-content-secondary); }
.wlkr-alert-action { display: flex; flex-wrap: wrap; gap: var(--wlkr-space-2); margin-block-start: var(--wlkr-space-2_5); }
.wlkr-alert-dismiss {
  position: relative;
  appearance: none;
  display: inline-grid;
  flex: none;
  place-items: center;
  inline-size: var(--wlkr-control-h-xs);
  block-size: var(--wlkr-control-h-xs);
  margin-block: calc(var(--wlkr-space-0_5) * -1);
  margin-inline-end: calc(var(--wlkr-space-0_5) * -1);
  padding: 0;
  border: 0;
  border-radius: var(--wlkr-radius-sm);
  background: transparent;
  color: var(--wlkr-content-tertiary);
  font-family: inherit;
  cursor: pointer;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
/* A larger touch target than the visible square. */
.wlkr-alert-dismiss::after { content: ""; position: absolute; inset: calc(var(--wlkr-space-2) * -1); }
.wlkr-alert-dismiss svg { inline-size: var(--wlkr-control-icon-xs); block-size: var(--wlkr-control-icon-xs); }
.wlkr-alert-dismiss:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-alert-dismiss:active { transform: scale(var(--wlkr-press-scale)); background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-alert-dismiss:hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-alert-dismiss { transition: none; }
  .wlkr-alert-dismiss:active { transform: none; }
}
`

const toneIcons: Record<AlertTone, React.ReactNode> = {
  neutral: <Bell />,
  info: <Info />,
  success: <CircleCheck />,
  warning: <TriangleAlert />,
  danger: <OctagonAlert />,
}

export function Alert({ tone = "neutral", title, icon, action, onDismiss, dismissLabel = "Dismiss", className, children, ...props }: AlertProps) {
  return <>
    <style href="wlkr-alert" precedence="default">{styles}</style>
    <div role={tone === "danger" ? "alert" : "status"} {...props} className={cn("wlkr-alert", className)} data-tone={tone}>
      {icon !== null && <span className="wlkr-alert-icon" aria-hidden="true">{icon ?? toneIcons[tone]}</span>}
      <div className="wlkr-alert-body">
        {title != null && <div className="wlkr-alert-title">{title}</div>}
        {children != null && <div className="wlkr-alert-description">{children}</div>}
        {action != null && <div className="wlkr-alert-action">{action}</div>}
      </div>
      {onDismiss && (
        <button type="button" className="wlkr-alert-dismiss" aria-label={dismissLabel} onClick={onDismiss}>
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  </>
}

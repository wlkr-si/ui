import type * as React from "react"
import { cn } from "@/lib/utils"

export type EmptyStateSize = "sm" | "default"
export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  actions?: React.ReactNode
  size?: EmptyStateSize
  bordered?: boolean
  titleAs?: "h2" | "h3" | "h4" | "h5" | "h6" | "p"
}

const styles = `
.wlkr-empty-state {
  --wlkr-empty-state-measure: 44ch;
  --wlkr-empty-state-dot: 1px;
  --wlkr-empty-state-fade: 30%;
  --wlkr-empty-state-tile: var(--wlkr-space-12);
  --wlkr-empty-state-icon: var(--wlkr-space-5);
  --wlkr-empty-state-ring: var(--wlkr-space-8);
  --wlkr-empty-state-cell: var(--wlkr-space-3);
  --wlkr-empty-state-pad: var(--wlkr-space-12);
  --wlkr-empty-state-gap: var(--wlkr-space-5);
  --wlkr-empty-state-title: var(--wlkr-text-md);
  --wlkr-empty-state-text: var(--wlkr-text-sm);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--wlkr-empty-state-gap);
  inline-size: 100%;
  min-inline-size: 0;
  padding: var(--wlkr-empty-state-pad) var(--wlkr-space-6);
  color: var(--wlkr-content-primary);
  font-family: inherit;
  text-align: center;
}
.wlkr-empty-state[data-size=sm] {
  --wlkr-empty-state-tile: var(--wlkr-space-10);
  --wlkr-empty-state-icon: var(--wlkr-space-4);
  --wlkr-empty-state-ring: var(--wlkr-space-6);
  --wlkr-empty-state-pad: var(--wlkr-space-8);
  --wlkr-empty-state-gap: var(--wlkr-space-4);
  --wlkr-empty-state-title: var(--wlkr-text-sm);
  --wlkr-empty-state-text: var(--wlkr-text-xs);
}
.wlkr-empty-state[data-bordered] {
  border: var(--wlkr-control-border) dashed var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
}
.wlkr-empty-state-mark {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  flex: none;
}
/* A dotted grid behind the tile, faded out towards its edge so it reads as a ring. */
.wlkr-empty-state-mark::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: calc(var(--wlkr-empty-state-ring) * -1);
  background-image: radial-gradient(circle, var(--wlkr-border-strong) var(--wlkr-empty-state-dot), transparent var(--wlkr-empty-state-dot));
  background-size: var(--wlkr-empty-state-cell) var(--wlkr-empty-state-cell);
  background-position: center;
  mask-image: radial-gradient(closest-side, var(--wlkr-content-primary) var(--wlkr-empty-state-fade), transparent);
  pointer-events: none;
}
.wlkr-empty-state-tile {
  display: grid;
  place-items: center;
  inline-size: var(--wlkr-empty-state-tile);
  block-size: var(--wlkr-empty-state-tile);
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-lg);
  box-shadow: var(--wlkr-shadow-raised);
  color: var(--wlkr-content-secondary);
}
.wlkr-empty-state-tile svg { inline-size: var(--wlkr-empty-state-icon); block-size: var(--wlkr-empty-state-icon); }
.wlkr-empty-state-text {
  display: grid;
  gap: var(--wlkr-space-1);
  max-inline-size: var(--wlkr-empty-state-measure);
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.wlkr-empty-state-title {
  margin: 0;
  color: var(--wlkr-content-primary);
  font-size: var(--wlkr-empty-state-title);
  font-weight: var(--wlkr-weight-medium);
  line-height: 1.3;
  letter-spacing: -.01em;
  text-wrap: balance;
}
.wlkr-empty-state-description {
  margin: 0;
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-empty-state-text);
  line-height: 1.5;
  text-wrap: pretty;
}
.wlkr-empty-state-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--wlkr-space-2); }
.wlkr-empty-state-extra { color: var(--wlkr-content-tertiary); font-size: var(--wlkr-empty-state-text); line-height: 1.5; }
`

export function EmptyState({ title, description, icon, actions, size = "default", bordered, titleAs: Title = "h3", className, children, ...props }: EmptyStateProps) {
  return <>
    <style href="wlkr-empty-state" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-empty-state", className)} data-size={size} data-bordered={bordered || undefined}>
      {icon != null && (
        <div className="wlkr-empty-state-mark" aria-hidden="true">
          <span className="wlkr-empty-state-tile">{icon}</span>
        </div>
      )}
      <div className="wlkr-empty-state-text">
        <Title className="wlkr-empty-state-title">{title}</Title>
        {description != null && <p className="wlkr-empty-state-description">{description}</p>}
      </div>
      {actions != null && <div className="wlkr-empty-state-actions">{actions}</div>}
      {children != null && <div className="wlkr-empty-state-extra">{children}</div>}
    </div>
  </>
}

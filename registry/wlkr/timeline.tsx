import type * as React from "react"
import { cn } from "@/lib/utils"

export type TimelineSize = "sm" | "default"
export type TimelineTone = "neutral" | "success" | "warning" | "danger" | "brand"
export type TimelineProps = React.ComponentProps<"ol"> & {
  size?: TimelineSize
}
export type TimelineItemProps = Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode
  time?: React.ReactNode
  dateTime?: string
  icon?: React.ReactNode
  tone?: TimelineTone
  current?: boolean
}

const styles = `
.wlkr-timeline {
  --wlkr-timeline-pulse-from: 0.55;
  --wlkr-timeline-pulse-from-icon: 0.75;
  --wlkr-timeline-pulse-peak: 0.6;
  --wlkr-timeline-pulse-rest: 0.35;
  --wlkr-timeline-marker: var(--wlkr-space-6);
  --wlkr-timeline-dot: var(--wlkr-space-2);
  --wlkr-timeline-icon: calc(var(--wlkr-space-3) + var(--wlkr-space-0_5));
  --wlkr-timeline-text: var(--wlkr-control-text-md);
  --wlkr-timeline-meta: var(--wlkr-text-xs);
  --wlkr-timeline-gap: var(--wlkr-space-5);
  --wlkr-timeline-tone: var(--wlkr-content-tertiary);
  box-sizing: border-box;
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
}
.wlkr-timeline[data-size=sm] {
  --wlkr-timeline-marker: var(--wlkr-space-5);
  --wlkr-timeline-icon: var(--wlkr-space-3);
  --wlkr-timeline-text: var(--wlkr-control-text-sm);
  --wlkr-timeline-meta: var(--wlkr-text-2xs);
  --wlkr-timeline-gap: var(--wlkr-space-3);
}
.wlkr-timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: var(--wlkr-timeline-marker) minmax(0, 1fr);
  column-gap: var(--wlkr-space-3);
  padding-block-end: var(--wlkr-timeline-gap);
}
.wlkr-timeline-item:last-child { padding-block-end: 0; }
/* The rail runs from under one marker to just above the next, so the last item ends the line. */
.wlkr-timeline-item:not(:last-child)::before {
  content: "";
  position: absolute;
  inset-block: calc(var(--wlkr-timeline-marker) + var(--wlkr-space-0_5)) var(--wlkr-space-0_5);
  inset-inline-start: calc((var(--wlkr-timeline-marker) - var(--wlkr-control-border)) / 2);
  inline-size: var(--wlkr-control-border);
  background: var(--wlkr-border-default);
}
.wlkr-timeline-item[data-tone=success] { --wlkr-timeline-tone: var(--wlkr-success); }
.wlkr-timeline-item[data-tone=warning] { --wlkr-timeline-tone: var(--wlkr-warning); }
.wlkr-timeline-item[data-tone=danger] { --wlkr-timeline-tone: var(--wlkr-danger); }
.wlkr-timeline-item[data-tone=brand] { --wlkr-timeline-tone: var(--wlkr-brand); }
.wlkr-timeline-item[data-current][data-tone=neutral] { --wlkr-timeline-tone: var(--wlkr-content-primary); }
.wlkr-timeline-marker {
  display: grid;
  place-items: center;
  inline-size: var(--wlkr-timeline-marker);
  block-size: var(--wlkr-timeline-marker);
}
.wlkr-timeline-node {
  position: relative;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  inline-size: var(--wlkr-timeline-dot);
  block-size: var(--wlkr-timeline-dot);
  color: var(--wlkr-timeline-tone);
  background: var(--wlkr-timeline-tone);
  border-radius: var(--wlkr-radius-full);
}
.wlkr-timeline-node[data-icon] {
  --wlkr-timeline-pulse-from: var(--wlkr-timeline-pulse-from-icon);
  inline-size: 100%;
  block-size: 100%;
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
}
.wlkr-timeline-node svg {
  inline-size: var(--wlkr-timeline-icon);
  block-size: var(--wlkr-timeline-icon);
}
.wlkr-timeline-item[data-current] .wlkr-timeline-node::after {
  content: "";
  position: absolute;
  inset: calc(var(--wlkr-space-1) * -1);
  border: var(--wlkr-focus-width) solid var(--wlkr-timeline-tone);
  border-radius: inherit;
  opacity: 0;
  pointer-events: none;
  animation: wlkr-timeline-pulse calc(var(--wlkr-duration-slower) * 4) var(--wlkr-ease-out) infinite;
}
@keyframes wlkr-timeline-pulse {
  from { transform: scale(var(--wlkr-timeline-pulse-from)); opacity: var(--wlkr-timeline-pulse-peak); }
  to { transform: scale(1); opacity: 0; }
}
.wlkr-timeline-content { min-inline-size: 0; }
.wlkr-timeline-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--wlkr-space-3);
  line-height: var(--wlkr-timeline-marker);
}
.wlkr-timeline-title {
  min-inline-size: 0;
  color: var(--wlkr-content-primary);
  font-size: var(--wlkr-timeline-text);
  font-weight: var(--wlkr-weight-medium);
  overflow-wrap: anywhere;
}
.wlkr-timeline-time {
  flex: none;
  color: var(--wlkr-content-tertiary);
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-timeline-meta);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.wlkr-timeline-body {
  margin-block-start: var(--wlkr-space-0_5);
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-timeline-text);
  line-height: 1.5;
  overflow-wrap: anywhere;
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-timeline-item[data-current] .wlkr-timeline-node::after {
    animation: none;
    opacity: var(--wlkr-timeline-pulse-rest);
  }
}
`

export function Timeline({ size = "default", className, children, ...props }: TimelineProps) {
  return <>
    <style href="wlkr-timeline" precedence="default">{styles}</style>
    <ol {...props} className={cn("wlkr-timeline", className)} data-size={size}>{children}</ol>
  </>
}

export function TimelineItem({ title, time, dateTime, icon, tone = "neutral", current, className, children, ...props }: TimelineItemProps) {
  return (
    <li {...props} className={cn("wlkr-timeline-item", className)} data-tone={tone} data-current={current || undefined} aria-current={current ? "step" : undefined}>
      <span className="wlkr-timeline-marker" aria-hidden="true">
        <span className="wlkr-timeline-node" data-icon={icon ? "" : undefined}>{icon}</span>
      </span>
      <div className="wlkr-timeline-content">
        <div className="wlkr-timeline-head">
          <div className="wlkr-timeline-title">{title}</div>
          {time != null && <time className="wlkr-timeline-time" dateTime={dateTime}>{time}</time>}
        </div>
        {children != null && children !== false && <div className="wlkr-timeline-body">{children}</div>}
      </div>
    </li>
  )
}

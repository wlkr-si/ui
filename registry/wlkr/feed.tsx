import type * as React from "react"
import { Avatar, type AvatarProps } from "@/registry/wlkr/avatar"
import { Badge } from "@/registry/wlkr/badge"
import { cn } from "@/lib/utils"

export type FeedEvent = {
  id: string
  text: React.ReactNode
  dateTime: string
  relativeTime: string
  unread?: boolean
} & (
  | { avatar: Pick<AvatarProps, "name" | "src" | "initials">; icon?: never }
  | { icon: React.ReactNode; avatar?: never }
)

export type FeedProps = Omit<React.ComponentProps<"ul">, "children" | "dangerouslySetInnerHTML"> & {
  events: readonly FeedEvent[]
  /** Shown when there are no events. */
  emptyText?: string
}

const styles = `
.wlkr-feed { display: grid; inline-size: 100%; margin: 0; padding: 0; list-style: none; font-family: inherit; container: wlkr-feed / inline-size; }
.wlkr-feed-empty { color: var(--wlkr-chart-axis-text); font-size: var(--wlkr-text-xs); }
.wlkr-feed-row {
  display: grid;
  grid-template-columns: var(--wlkr-control-h-xs) minmax(0, 1fr);
  align-items: start;
  gap: var(--wlkr-space-2);
  padding-block: var(--wlkr-space-2);
}
.wlkr-feed-row + .wlkr-feed-row { border-block-start: var(--wlkr-control-border) solid var(--wlkr-border-subtle); }
.wlkr-feed-row:first-child { padding-block-start: 0; }
.wlkr-feed-row:last-child { padding-block-end: 0; }
.wlkr-feed-icon {
  display: grid;
  place-items: center;
  inline-size: var(--wlkr-control-h-xs);
  block-size: var(--wlkr-control-h-xs);
  border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-fill-secondary);
  color: var(--wlkr-content-secondary);
}
.wlkr-feed-icon svg { inline-size: var(--wlkr-control-icon-xs); block-size: var(--wlkr-control-icon-xs); }
.wlkr-feed-content {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--wlkr-space-0_5) var(--wlkr-space-2);
  min-block-size: var(--wlkr-control-h-xs);
  align-content: center;
}
.wlkr-feed-text {
  display: flex;
  align-items: baseline;
  flex: 1 1 auto;
  gap: var(--wlkr-space-1_5);
  min-inline-size: 0;
  color: var(--wlkr-content-primary);
  font-size: var(--wlkr-control-text-sm);
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.wlkr-feed-text > span:first-child { min-inline-size: 0; }
/* A narrow feed puts every time on its own line, so rows do not differ by how long their words are. */
@container wlkr-feed (max-width: 420px) {
  .wlkr-feed-text { flex-basis: 100%; }
}
.wlkr-feed-time {
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-xs);
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`

export function Feed({ events, emptyText = "No activity yet", className, ...props }: FeedProps) {
  return <>
    <style href="wlkr-feed" precedence="default">{styles}</style>
    <ul {...props} role="list" className={cn("wlkr-feed", className)}>
      {events.length === 0 && <li className="wlkr-feed-empty">{emptyText}</li>}
      {events.map(event => <li className="wlkr-feed-row" key={event.id}>
        {event.avatar
          ? <Avatar {...event.avatar} size="xs" aria-hidden="true" />
          : <span className="wlkr-feed-icon" aria-hidden="true">{event.icon}</span>}
        <div className="wlkr-feed-content">
          <div className="wlkr-feed-text">
            <span>{event.text}</span>
            {event.unread && <Badge variant="dot" tone="brand" aria-label="Unread" />}
          </div>
          <time className="wlkr-feed-time" dateTime={event.dateTime}>{event.relativeTime}</time>
        </div>
      </li>)}
    </ul>
  </>
}

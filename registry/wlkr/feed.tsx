import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Avatar, type AvatarProps } from "@/registry/wlkr/avatar"
import { Badge } from "@/registry/wlkr/badge"
import type { LayoutStyles } from "./layout"
import { color, control, radius, space, text } from "./tokens.stylex"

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

export type FeedProps = Omit<React.ComponentProps<"ul">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  events: readonly FeedEvent[]
  /** Shown when there are no events. */
  emptyText?: string
  /** Where the feed sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Feed has. Everything else comes from the tokens. */
const local = {
  leading: 1.4,
}

const styles = stylex.create({
  root: {
    display: "grid",
    inlineSize: "100%",
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontFamily: "inherit",
    containerName: "wlkr-feed",
    containerType: "inline-size",
  },
  empty: { color: color.chartAxisText, fontSize: text.xs },
  row: {
    display: "grid",
    gridTemplateColumns: `${control.hXs} minmax(0, 1fr)`,
    alignItems: "start",
    gap: space[2],
    paddingBlockStart: { default: space[2], ":first-child": 0 },
    paddingBlockEnd: { default: space[2], ":last-child": 0 },
  },
  icon: {
    "--wlkr-icon-size": control.iconXs,
    display: "grid",
    placeItems: "center",
    inlineSize: control.hXs,
    blockSize: control.hXs,
    borderRadius: radius.full,
    backgroundColor: color.fillSecondary,
    color: color.contentSecondary,
  },
  content: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    alignContent: "center",
    rowGap: space["0_5"],
    columnGap: space[2],
    minBlockSize: control.hXs,
  },
  text: {
    display: "flex",
    alignItems: "baseline",
    flexGrow: 1,
    flexShrink: 1,
    /** A narrow feed puts every time on its own line, so rows do not differ by how long their words are. */
    flexBasis: { default: "auto", "@container wlkr-feed (max-width: 420px)": "100%" },
    gap: space["1_5"],
    minInlineSize: 0,
    color: color.contentPrimary,
    fontSize: control.textSm,
    lineHeight: local.leading,
    overflowWrap: "anywhere",
  },
  words: { minInlineSize: 0 },
  time: {
    color: color.contentSecondary,
    fontSize: text.xs,
    lineHeight: local.leading,
    fontVariantNumeric: "tabular-nums",
    overflowWrap: "anywhere",
  },
})

export function Feed({ events, emptyText = "No activity yet", className, xstyle, ...props }: FeedProps) {
  const sx = stylex.props(styles.root, xstyle)
  return (
    <ul {...props} {...sx} role="list" className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      {events.length === 0 && <li {...stylex.props(styles.empty)}>{emptyText}</li>}
      {events.map(event => <li {...stylex.props(styles.row)} key={event.id}>
        {event.avatar
          ? <Avatar {...event.avatar} size="xs" aria-hidden="true" />
          : <span {...stylex.props(styles.icon)} data-wlkr-icons="" aria-hidden="true">{event.icon}</span>}
        <div {...stylex.props(styles.content)}>
          <div {...stylex.props(styles.text)}>
            <span {...stylex.props(styles.words)}>{event.text}</span>
            {event.unread && <Badge variant="dot" tone="brand" aria-label="Unread" />}
          </div>
          <time {...stylex.props(styles.time)} dateTime={event.dateTime}>{event.relativeTime}</time>
        </div>
      </li>)}
    </ul>
  )
}

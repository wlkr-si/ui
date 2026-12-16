import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, focus, layout, space } from "./tokens.stylex"

export type SidePanelProps = Omit<React.ComponentProps<"aside">, "style"> & {
  /** `side` is a column of fixed width that fills the height and scrolls on its own. `under` sits under the content: it
   *  takes the width it is given and grows with its cards, which then sit side by side. */
  placement?: "side" | "under"
  /** Where the panel sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only SidePanel has. Everything else comes from the tokens. */
const local = {
  /** The narrowest a card gets before the next one moves under it. */
  cardMin: "224px",
}

/** AppShell's frame is a container. Narrower than the panel break it moves the panel under the content, and narrower
 *  than the rail break it tightens the gutters, so the panel follows the frame rather than the screen. */
const underContent = "@container wlkr-app-shell (max-width: 1100px)"
/* The panel keeps the content's gutters: 16px on narrow frames, 24px between blocks and above and below them from 768px,
   and 24px at the sides from 1024px, as in shadcn's dashboard. */
const narrowGaps = "@container wlkr-app-shell (max-width: 767px)"
const narrowSides = "@container wlkr-app-shell (max-width: 1023px)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    alignContent: "start",
    gap: { default: layout.gutter, [narrowGaps]: layout.gutterSm },
    gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${local.cardMin}), 1fr))`,
    width: { default: layout.panelW, [underContent]: "auto" },
    height: { default: "100%", [underContent]: "auto" },
    minHeight: 0,
    paddingBlock: { default: layout.gutter, [narrowGaps]: layout.gutterSm },
    paddingInline: { default: layout.gutter, [narrowSides]: layout.gutterSm },
    overflowX: { default: "hidden", [underContent]: "visible" },
    overflowY: { default: "auto", [underContent]: "visible" },
    overscrollBehavior: "contain",
    backgroundColor: color.surfacePage,
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` },
  },
  under: { width: "100%", height: "auto" },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** The right-hand column of stacked cards. Given more width, as when AppShell moves it under the content, the cards sit
 *  side by side. Cards straight inside it take an inset, through data-wlkr-side-panel. */
export function SidePanel({ placement = "side", className, xstyle, children, "aria-label": label = "Side panel", ...props }: SidePanelProps) {
  return <aside {...props} aria-label={label} {...withClass(stylex.props(styles.root, placement === "under" && styles.under, xstyle), className)} data-wlkr-side-panel="">{children}</aside>
}

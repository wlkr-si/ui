import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control } from "./tokens.stylex"

export type SeparatorProps = Omit<React.ComponentProps<"div">, "children" | "role" | "style"> & {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
  /** Where the separator sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    flex: "none",
    inlineSize: "100%",
    blockSize: control.border,
    backgroundColor: color.borderSubtle,
  },
  vertical: {
    alignSelf: "stretch",
    inlineSize: control.border,
    blockSize: "auto",
    minBlockSize: control.hXs,
  },
})

/** A hairline between groups, horizontal or vertical, decorative unless it marks a real break. */
export function Separator({ orientation = "horizontal", decorative = true, className, xstyle, ...props }: SeparatorProps) {
  const sx = stylex.props(styles.root, orientation === "vertical" && styles.vertical, xstyle)
  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      role={decorative ? undefined : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      aria-hidden={decorative || props["aria-hidden"]}
    />
  )
}

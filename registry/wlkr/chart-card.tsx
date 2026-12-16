import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Card, CardCaption, CardContent, CardFooter, CardHeader, CardTitle, CardTools, type CardTitleProps } from "@/registry/wlkr/card"
import { ChartLegendScope } from "@/registry/wlkr/chart-legend"
import type { LayoutStyles } from "./layout"
import { control } from "./tokens.stylex"

export type ChartCardProps = Omit<React.ComponentProps<"div">, "title" | "children" | "style"> & {
  title: React.ReactNode
  /** The heading level of the title. */
  titleAs?: CardTitleProps["as"]
  actions?: React.ReactNode
  legend?: React.ReactNode
  footnote?: React.ReactNode
  /** Sets the chart on a flat tint of the page, as Card does. */
  tint?: boolean
  /** Where the card sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
  children: React.ReactNode
}

const styles = stylex.create({
  /** The title row keeps one height whether or not it has actions. */
  header: { minBlockSize: control.hSm },
  plot: { minInlineSize: 0 },
  footnote: { fontStyle: "italic" },
})

export function ChartCard({ title, titleAs, actions, legend, footnote, children, ...props }: ChartCardProps) {
  return (
    <Card {...props}>
      <CardHeader {...stylex.props(styles.header)}>
        <CardTitle as={titleAs}>{title}</CardTitle>
        {actions != null && <CardTools>{actions}</CardTools>}
      </CardHeader>
      <ChartLegendScope>
        {legend}
        <CardContent {...stylex.props(styles.plot)}>{children}</CardContent>
      </ChartLegendScope>
      {footnote != null && <CardFooter><CardCaption {...stylex.props(styles.footnote)}>{footnote}</CardCaption></CardFooter>}
    </Card>
  )
}

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardCaption, CardContent, CardFooter, CardHeader, CardTitle, CardTools, type CardTitleProps } from "@/registry/wlkr/card"
import { ChartLegendScope } from "@/registry/wlkr/chart-legend"

export type ChartCardProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode
  /** The heading level of the title. */
  titleAs?: CardTitleProps["as"]
  actions?: React.ReactNode
  legend?: React.ReactNode
  footnote?: React.ReactNode
  /** Sets the chart on a flat tint of the page, as Card does. */
  tint?: boolean
  children: React.ReactNode
}

const styles = `
.wlkr-chart-card .wlkr-chart-card-header { min-block-size: var(--wlkr-control-h-sm); }
.wlkr-chart-card-plot { min-inline-size: 0; }
.wlkr-chart-card-footnote { font-style: italic; }
`

export function ChartCard({ title, titleAs, actions, legend, footnote, className, children, ...props }: ChartCardProps) {
  return <>
    <style href="wlkr-chart-card" precedence="default">{styles}</style>
    <Card {...props} className={cn("wlkr-chart-card", className)}>
      <CardHeader className="wlkr-chart-card-header">
        <CardTitle as={titleAs}>{title}</CardTitle>
        {actions != null && <CardTools>{actions}</CardTools>}
      </CardHeader>
      <ChartLegendScope>
        {legend}
        <CardContent className="wlkr-chart-card-plot">{children}</CardContent>
      </ChartLegendScope>
      {footnote != null && <CardFooter><CardCaption className="wlkr-chart-card-footnote">{footnote}</CardCaption></CardFooter>}
    </Card>
  </>
}

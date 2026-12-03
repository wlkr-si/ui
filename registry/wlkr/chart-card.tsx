import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardCaption, CardContent, CardFooter, CardHeader, CardTitle, CardTools } from "@/registry/wlkr/card"
import { ChartLegendScope } from "@/registry/wlkr/chart-legend"

export type ChartCardProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode
  actions?: React.ReactNode
  legend?: React.ReactNode
  footnote?: React.ReactNode
  children: React.ReactNode
}

const styles = `
.wlkr-chart-card .wlkr-chart-card-header { min-block-size: var(--wlkr-control-h-sm); }
.wlkr-chart-card-plot { min-inline-size: 0; }
.wlkr-chart-card-footnote { font-style: italic; }
`

export function ChartCard({ title, actions, legend, footnote, className, children, ...props }: ChartCardProps) {
  return <>
    <style href="wlkr-chart-card" precedence="default">{styles}</style>
    <Card {...props} className={cn("wlkr-chart-card", className)}>
      <CardHeader className="wlkr-chart-card-header">
        <CardTitle>{title}</CardTitle>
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

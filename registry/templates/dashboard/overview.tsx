"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { Feed } from "@/registry/wlkr/feed"
import { LineChart } from "@/registry/wlkr/line-chart"
import { PageColumns, PageHeader, PageLayout } from "@/registry/wlkr/page-layout"
import { RankedBars } from "@/registry/wlkr/ranked-bars"
import { Select } from "@/registry/wlkr/select"
import { Sparkline } from "@/registry/wlkr/sparkline"
import { Stat, Stats } from "@/registry/wlkr/stat"
import type { DashboardData, Period, SeriesId } from "./data"

type OverviewData = Pick<DashboardData, "periods" | "metrics" | "growth" | "features" | "events">

export function Overview({ data, title, onViewReports }: { data: OverviewData; title: string; onViewReports: () => void }) {
  const { events, features, growth, metrics, periods } = data
  const [period, setPeriod] = React.useState<Period>("30")
  const [series, setSeries] = React.useState<SeriesId>("users")
  const shown = growth[series]

  return <PageLayout>
    <PageHeader
      title={title}
      actions={<Select aria-label="Reporting period" value={period} onChange={event => setPeriod(event.target.value as Period)}>
        {periods.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
      </Select>}
    />
    <Stats role="group" aria-label="Key metrics">
      {metrics.map(({ id, label, icon: Icon, readings }) => {
        const { value, change, direction, tone, trend } = readings[period]
        const steady = trend.every(point => point === trend[0])
        return <Stat tint
          key={id}
          label={label}
          icon={<Icon />}
          value={value}
          trend={{ direction, tone, value: change }}
          chart={<Sparkline data={[...trend]} label={`${label} trend`} min={steady ? trend[0] - 1 : undefined} max={steady ? trend[0] + 1 : undefined} />}
        />
      })}
    </Stats>
    <PageColumns>
      <ChartCard tint
        title="Growth over time"
        titleAs="h2"
        actions={<Select size="sm" aria-label="Chart metric" value={series} onChange={event => setSeries(event.target.value as SeriesId)}>
          {Object.entries(growth).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
        </Select>}
      >
        <LineChart label={`${shown.label} by month`} series={[{ id: series, label: shown.label, points: shown.points }]} />
      </ChartCard>
      <ChartCard tint title="Top features" titleAs="h2" actions={<Button variant="ghost" size="sm" onClick={onViewReports}>View all</Button>}>
        <RankedBars label="Top features by adoption" items={features} max={100} unit="%" />
      </ChartCard>
    </PageColumns>
    <Card tint>
      <CardHeader><CardTitle as="h2">Recent activity</CardTitle></CardHeader>
      <CardContent>
        <Feed events={events.map(({ person, ...event }) => ({ ...event, avatar: { name: person } }))} />
      </CardContent>
    </Card>
  </PageLayout>
}

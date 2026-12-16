"use client"

import { Bell, Bold, CloudUpload, Italic, Underline } from "lucide-react"
import { Alert } from "@/registry/wlkr/alert"
import { Avatar, AvatarGroup } from "@/registry/wlkr/avatar"
import { Badge } from "@/registry/wlkr/badge"
import { BarChart } from "@/registry/wlkr/bar-chart"
import { Button } from "@/registry/wlkr/button"
import { Card, CardCaption, CardContent, CardFooter, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { ChartLegend } from "@/registry/wlkr/chart-legend"
import { Checkbox } from "@/registry/wlkr/checkbox"
import { Checklist } from "@/registry/wlkr/checklist"
import { Chip } from "@/registry/wlkr/chip"
import { DonutChart } from "@/registry/wlkr/donut-chart"
import { EmptyState } from "@/registry/wlkr/empty-state"
import { Feed } from "@/registry/wlkr/feed"
import { Field } from "@/registry/wlkr/field"
import { IconButton } from "@/registry/wlkr/icon-button"
import { Input } from "@/registry/wlkr/input"
import { LineChart } from "@/registry/wlkr/line-chart"
import { Progress } from "@/registry/wlkr/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"
import { RankedBars } from "@/registry/wlkr/ranked-bars"
import { Segmented } from "@/registry/wlkr/segmented"
import { Select } from "@/registry/wlkr/select"
import { Slider } from "@/registry/wlkr/slider"
import { StackedBar } from "@/registry/wlkr/stacked-bar"
import { Stat } from "@/registry/wlkr/stat"
import { StatusDot } from "@/registry/wlkr/status-dot"
import { Switch } from "@/registry/wlkr/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"
import { Tabs } from "@/registry/wlkr/tabs"
import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"
import s from "./collage.module.css"

/* Create's canvas: a collage of system: true components, so the palette shows on everything it reaches.
   Static sample data, as blocks use. A small studio's week: a release, its visitors, its team and its bills. */

const month = (m: number) => Date.UTC(2026, m, 1)
const visitors = [
  { id: "direct", label: "Direct", color: 1 as const, points: [420, 510, 480, 620, 700, 760, 820].map((value, i) => ({ time: month(i + 5), value })) },
  { id: "search", label: "Search", color: 2 as const, points: [300, 340, 410, 390, 460, 540, 610].map((value, i) => ({ time: month(i + 5), value })) },
]

function Overview() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>This month</CardTitle></CardHeader>
    <CardContent>
      <div className={s.pair}>
        <Stat label="Revenue" value="$48,210" trend={{ direction: "up", value: "12%" }} note="Since November" />
        <Stat label="Members" value="1,284" trend={{ direction: "up", value: "4%" }} note="Paying" />
      </div>
    </CardContent>
  </Card>
}

function Visitors() {
  return <ChartCard tint className={s.tile} title="Visitors" legend={<ChartLegend series={visitors} />} footnote="June to December">
    <LineChart label="Visitors by month" series={visitors} />
  </ChartCard>
}

function NewProject() {
  return <Card tint className={s.tile}>
    <CardHeader>
      <CardTitle>New project</CardTitle>
      <CardCaption>Pick a name and where it runs. You can change both later.</CardCaption>
    </CardHeader>
    <CardContent className={s.form}>
      <Field label="Name"><Input name="project" defaultValue="Harbour" /></Field>
      <Select label="Region" aria-label="Region" defaultValue="fra">
        <option value="fra">Frankfurt</option>
        <option value="iad">Washington</option>
        <option value="syd">Sydney</option>
      </Select>
      <RadioGroup aria-label="Plan" defaultValue="team" orientation="horizontal">
        <RadioGroupItem value="solo">Solo</RadioGroupItem>
        <RadioGroupItem value="team">Team</RadioGroupItem>
      </RadioGroup>
      <div className={s.options}>
        <Switch name="notify" defaultChecked>Tell me when it deploys</Switch>
        <Checkbox name="preview" defaultChecked>Preview every branch</Checkbox>
      </div>
    </CardContent>
    <CardFooter className={s.actions}>
      <Button>Create project</Button>
      <Button variant="secondary">Cancel</Button>
    </CardFooter>
  </Card>
}

function Status() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Status</CardTitle></CardHeader>
    <CardContent className={s.stack}>
      <p className={s.line}><StatusDot status="live">All systems running</StatusDot></p>
      <div className={s.badges}>
        <Badge tone="brand">Beta</Badge>
        <Badge tone="success">Paid</Badge>
        <Badge tone="warning">Due Friday</Badge>
        <Badge>Draft</Badge>
      </div>
      <Alert tone="info" title="Sydney is open">New projects can run there from today.</Alert>
    </CardContent>
  </Card>
}

function Releases() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Release 2.4</CardTitle></CardHeader>
    <CardContent>
      <Timeline size="sm">
        <TimelineItem title="Rolling out to everyone" time="10:12" tone="brand" current />
        <TimelineItem title="Checks passed" time="09:58" tone="success" />
        <TimelineItem title="Build started" time="09:41" />
      </Timeline>
    </CardContent>
  </Card>
}

function Storage() {
  return <ChartCard tint className={s.tile} title="Storage">
    <DonutChart label="Storage by kind" centerLabel="GB" data={[
      { label: "Media", value: 42 },
      { label: "Backups", value: 27 },
      { label: "Logs", value: 14 },
      { label: "Other", value: 6 },
    ]} />
  </ChartCard>
}

function Team() {
  return <Card tint className={s.tile}>
    <CardHeader className={s.headerRow}>
      <CardTitle>Team</CardTitle>
      <AvatarGroup aria-label="Team members" max={3}>
        <Avatar name="Ines Moreau" size="sm" />
        <Avatar name="Tomás Ruiz" size="sm" />
        <Avatar name="Aiko Sato" size="sm" />
        <Avatar name="Dev Patel" size="sm" />
      </AvatarGroup>
    </CardHeader>
    <CardContent>
      <Feed events={[
        { id: "1", avatar: { name: "Ines Moreau" }, text: "Ines merged the pricing page", dateTime: "2026-12-15T09:20:00Z", relativeTime: "12 min", unread: true },
        { id: "2", avatar: { name: "Tomás Ruiz" }, text: "Tomás invited two reviewers", dateTime: "2026-12-15T08:02:00Z", relativeTime: "1 h" },
        { id: "3", avatar: { name: "Aiko Sato" }, text: "Aiko closed 6 issues", dateTime: "2026-12-14T16:40:00Z", relativeTime: "Yesterday" },
      ]} />
    </CardContent>
  </Card>
}

function Plan() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Plan</CardTitle></CardHeader>
    <CardContent className={s.stack}>
      <Segmented size="sm" label="Billing" defaultValue="year" options={[{ value: "month", label: "Monthly" }, { value: "year", label: "Yearly" }]} />
      <Slider label="Seats" defaultValue={12} min={1} max={50} showValue />
      <Progress label="Build minutes" value={640} max={1000} valueText="640 of 1,000" />
      <div className={s.badges}>
        <Chip size="xs" defaultPressed>Analytics</Chip>
        <Chip size="xs" defaultPressed={false}>Backups</Chip>
        <Chip size="xs" defaultPressed={false}>Support</Chip>
      </div>
    </CardContent>
  </Card>
}

function Deploys() {
  return <ChartCard tint className={s.tile} title="Deploys by team">
    <BarChart label="Deploys by team this week" labels={["Mon", "Tue", "Wed", "Thu", "Fri"]} series={[
      { name: "Web", values: [6, 9, 4, 8, 11] },
      { name: "API", values: [3, 5, 7, 4, 6] },
      { name: "Data", values: [2, 1, 3, 5, 2] },
    ]} />
  </ChartCard>
}

function Disk() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Disk</CardTitle></CardHeader>
    <CardContent className={s.stack}>
      <StackedBar label="Disk by kind" total={500} format={value => `${value} GB`} segments={[
        { name: "Media", value: 210 },
        { name: "Backups", value: 120 },
        { name: "Logs", value: 64 },
        { name: "Cache", value: 30 },
      ]} />
      <RankedBars label="Busiest pages" max={100} unit="%" items={[
        { label: "Pricing", value: 82 },
        { label: "Docs", value: 61 },
        { label: "Changelog", value: 34 },
      ]} />
    </CardContent>
  </Card>
}

function Setup() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Getting started</CardTitle></CardHeader>
    <CardContent>
      <Checklist progressLabel="Setup" items={[
        { id: "domain", label: "Connect a domain", done: true },
        { id: "team", label: "Invite the team", done: true },
        { id: "billing", label: "Add a payment method", done: false },
      ]} />
    </CardContent>
  </Card>
}

function Invoices() {
  return <Card tint className={s.tile}>
    <CardHeader><CardTitle>Invoices</CardTitle></CardHeader>
    <CardContent>
      <Table scrollLabel="Invoices">
        <TableHeader><TableRow><TableHead>Number</TableHead><TableHead>Status</TableHead><TableHead numeric>Total</TableHead></TableRow></TableHeader>
        <TableBody>
          <TableRow><TableCell>INV-2048</TableCell><TableCell><Badge tone="success">Paid</Badge></TableCell><TableCell numeric>$1,200</TableCell></TableRow>
          <TableRow><TableCell>INV-2049</TableCell><TableCell><Badge tone="warning">Due</Badge></TableCell><TableCell numeric>$860</TableCell></TableRow>
          <TableRow><TableCell>INV-2050</TableCell><TableCell><Badge>Draft</Badge></TableCell><TableCell numeric>$2,340</TableCell></TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
}

function Editor() {
  return <Card tint className={s.tile}>
    <CardHeader className={s.headerRow}>
      <CardTitle>Notes</CardTitle>
      <div className={s.tools} role="toolbar" aria-label="Formatting">
        <IconButton variant="plain" size="sm" aria-label="Bold" aria-pressed="true"><Bold aria-hidden="true" /></IconButton>
        <IconButton variant="plain" size="sm" aria-label="Italic" aria-pressed="false"><Italic aria-hidden="true" /></IconButton>
        <IconButton variant="plain" size="sm" aria-label="Underline" aria-pressed="false"><Underline aria-hidden="true" /></IconButton>
      </div>
    </CardHeader>
    <CardContent>
      <Tabs aria-label="Notes" size="sm" items={[
        { value: "today", label: "Today", panel: <p className={s.copy}>Ship the pricing page, then call the printers about the spring run.</p> },
        { value: "later", label: "Later", panel: <p className={s.copy}>Move the archive to cold storage.</p> },
      ]} />
    </CardContent>
  </Card>
}

function Inbox() {
  return <Card tint className={s.tile}>
    <EmptyState size="sm" icon={<Bell />} title="No new alerts" description="Alerts about your projects arrive here." actions={<Button variant="secondary" size="sm"><CloudUpload aria-hidden="true" />Import</Button>} />
  </Card>
}

/** The tiles in reading order; the columns fill top to bottom. */
export function Collage() {
  return <main className={s.collage} aria-label="Components in the current palette">
    <Overview />
    <NewProject />
    <Releases />
    <Visitors />
    <Status />
    <Setup />
    <Deploys />
    <Team />
    <Editor />
    <Storage />
    <Plan />
    <Invoices />
    <Disk />
    <Inbox />
  </main>
}

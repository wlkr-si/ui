import { Activity, ArrowDownRight, ArrowUpRight, FileText, House, Settings } from "lucide-react"
import { chartSeries, layoutSize } from "@/lib/tokens"

const pixels = (name: string) => layoutSize.find(token => token.name === name)?.value as string

function Region({ area, name, token, children }: { area: string; name: string; token?: string; children?: React.ReactNode }) {
  return <div className={`sys-frame-${area}`}>
    {children}
    <code>{name}{token && <span>{pixels(token)}</span>}</code>
  </div>
}

/** An app frame at its real sizes. It sheds regions at the same screen widths a frame does. */
export function FrameSpecimen() {
  return <div className="sys-frame" role="img" aria-label="App frame: header, rail, sidebar, content, side panel and status bar">
    <Region area="header" name="header" token="layout-header-h" />
    <div className="sys-frame-rail">
      {[House, Activity, FileText, Settings].map((Icon, index) => <span key={index} data-current={index === 0 || undefined}><Icon /></span>)}
      <code><span>{pixels("layout-rail-w")}</span></code>
    </div>
    <Region area="sidebar" name="sidebar" token="layout-sidebar-w" />
    <Region area="main" name="content"><i /><i /></Region>
    <Region area="panel" name="side panel" token="layout-panel-w" />
    <Region area="status" name="status bar" token="layout-statusbar-h" />
  </div>
}

const shed: Record<string, string[]> = {
  "layout-break-panel": ["rail", "sidebar", "main"],
  "layout-break-sidebar": ["rail", "main"],
  "layout-break-rail": ["main"],
}

/** What is left of a frame at and below one break. */
export function BreakSpecimen({ name }: { name: string }) {
  return <span className="sys-break" aria-hidden="true">
    {shed[name].map(region => <span key={region} data-region={region}>{region === "main" && <i />}</span>)}
  </span>
}

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const series = [
  { name: "Search", values: [46, 55, 52, 68, 74, 88] },
  { name: "Direct", values: [30, 34, 45, 43, 56, 63] },
  { name: "Referral", values: [24, 21, 28, 33, 31, 40] },
  { name: "Social", values: [10, 16, 13, 18, 22, 17] },
]
const ticks = [100, 75, 50, 25, 0]
const x = (index: number) => (index / (months.length - 1)) * 100
const sources = [["Chrome", 92], ["Safari", 78], ["Firefox", 61], ["Edge", 47], ["Arc", 36], ["Opera", 27], ["Brave", 19], ["Vivaldi", 12]] as const

/** The chart pattern at work: a line chart, ranked bars through all eight series, and both trend colours. */
export function ChartSpecimen() {
  return <div className="sys-chart">
    <div className="sys-chart-card">
      <div className="sys-chart-head">
        <strong>Visits</strong>
        <span className="sys-trend" data-tone="positive"><ArrowUpRight aria-hidden="true" />+18.9%</span>
        <span className="sys-trend" data-tone="negative"><ArrowDownRight aria-hidden="true" />−4.2% bounce</span>
      </div>
      <ul className="sys-legend">{series.map((line, index) => <li key={line.name}><span style={{ background: `var(--wlkr-chart-${index + 1})` }} />{line.name}</li>)}</ul>
      <div className="sys-line" role="img" aria-label={series.map(line => `${line.name}: ${line.values.join(", ")} from July to December`).join(". ")}>
        <div className="sys-line-y">{ticks.map(tick => <span key={tick} style={{ top: `${100 - tick}%` }}>{tick}</span>)}</div>
        <div className="sys-line-plot">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {ticks.map(tick => <line key={tick} data-axis={tick === 0 || undefined} x1="0" x2="100" y1={100 - tick} y2={100 - tick} />)}
            {series.map((line, index) => <polyline key={line.name} style={{ stroke: `var(--wlkr-chart-${index + 1})` }} points={line.values.map((value, at) => `${x(at)},${100 - value}`).join(" ")} />)}
          </svg>
          {series.map((line, index) => line.values.map((value, at) => <i key={`${line.name}-${at}`} style={{ left: `${x(at)}%`, top: `${100 - value}%`, background: `var(--wlkr-chart-${index + 1})` }} />))}
        </div>
        <div className="sys-line-ends">{series.map(line => <span key={line.name} style={{ top: `${100 - line.values[line.values.length - 1]}%` }}>{line.values[line.values.length - 1]}</span>)}</div>
        <div className="sys-line-x">{months.map((month, index) => <span key={month} style={{ left: `${x(index)}%` }}>{month}</span>)}</div>
      </div>
    </div>
    <div className="sys-chart-card">
      <div className="sys-chart-head"><strong>Browsers</strong></div>
      <ol className="sys-bars">{sources.map(([name, value], index) => <li key={name}>
        <span>{name}</span>
        <span><i style={{ width: `${value}%`, background: `var(--wlkr-${chartSeries[index].name})` }} /></span>
        <b>{value}</b>
      </li>)}</ol>
    </div>
  </div>
}

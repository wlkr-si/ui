// Sample data for the dashboard. Replace it with your own: the other files only read the DashboardData shape.
import {
  Activity, BarChart3, ChartColumn, Folder, HeartPulse, House, Inbox, Layers, ListTodo, NotebookPen, Plug,
  Settings, Star, UserRound, Users, Workflow, type LucideIcon,
} from "lucide-react"

export type SectionId = "workspace" | "directory" | "insights" | "administration"
export type Section = { id: SectionId; label: string; icon: LucideIcon }

export type Row = { name: string; detail: string }
export type View = {
  id: string
  label: string
  /** The page heading, when it says more than the label. */
  title?: string
  icon: LucideIcon
  /** The sidebar section the view lives in. Favorites show in every section. */
  section: SectionId
  favorite?: boolean
  /** Waiting items, shown as a badge in the sidebar. */
  count?: number
  /** What the view lists. The overview draws the dashboard instead. */
  rows?: readonly Row[]
}

export type Period = "30" | "7" | "90"
export type Metric = {
  id: string
  label: string
  icon: LucideIcon
  /** Each period's reading. direction says which way the change went; tone says whether that is good news, when it is not the usual (up is good). */
  readings: Record<Period, { value: string; change: string; direction: "up" | "down" | "flat"; tone?: "success" | "danger" | "neutral"; trend: readonly number[] }>
}

export type SeriesId = "users" | "projects"

export const workspace = { name: "Dashboard", version: "v1.0", status: "Sample data" }
export const account = { name: "Avery Quinn" }
export const links = [{ label: "Components", href: "https://ui.wlkr.si/components" }]

export const sections: readonly Section[] = [
  { id: "workspace", label: "Workspace", icon: House },
  { id: "directory", label: "Directory", icon: Users },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "administration", label: "Administration", icon: Settings },
]

export const views: readonly View[] = [
  { id: "overview", label: "Overview", title: "Workspace overview", icon: Layers, section: "workspace" },
  { id: "inbox", label: "Inbox", icon: Inbox, section: "workspace", count: 4, rows: [
    { name: "Project update", detail: "Unread" },
    { name: "Weekly report", detail: "Unread" },
    { name: "Access request", detail: "Unread" },
    { name: "Billing summary", detail: "Unread" },
  ] },
  { id: "projects", label: "Projects", icon: Folder, section: "workspace", rows: [
    { name: "Quarterly plan", detail: "In progress" },
    { name: "Priority list", detail: "In progress" },
    { name: "Research notes", detail: "Draft" },
  ] },
  { id: "activity", label: "Activity", icon: Activity, section: "workspace", rows: [
    { name: "Mina Okafor created a project", detail: "2 minutes ago" },
    { name: "Jonas Weber changed settings", detail: "12 minutes ago" },
    { name: "Priya Raman invited 3 teammates", detail: "1 hour ago" },
  ] },
  { id: "plan", label: "Quarterly plan", icon: Star, section: "workspace", favorite: true, rows: [
    { name: "Project brief", detail: "In progress" },
    { name: "Review milestones", detail: "Scheduled" },
  ] },
  { id: "priorities", label: "Priority list", icon: ListTodo, section: "workspace", favorite: true, rows: [
    { name: "Review reports", detail: "Open" },
    { name: "Finalize project plan", detail: "Open" },
  ] },
  { id: "research", label: "Research notes", icon: NotebookPen, section: "workspace", favorite: true, rows: [
    { name: "Discovery interviews", detail: "Draft" },
    { name: "Usage observations", detail: "Draft" },
  ] },
  { id: "team", label: "Team", icon: Users, section: "directory", rows: [
    { name: "Avery Quinn", detail: "Owner" },
    { name: "Mina Okafor", detail: "Editor" },
    { name: "Jonas Weber", detail: "Editor" },
    { name: "Priya Raman", detail: "Viewer" },
  ] },
  { id: "customers", label: "Customers", icon: UserRound, section: "directory", rows: [
    { name: "Northwind", detail: "Active" },
    { name: "Fabrikam", detail: "Active" },
    { name: "Tailspin", detail: "Trial" },
  ] },
  { id: "analytics", label: "Analytics", icon: ChartColumn, section: "insights", rows: [
    { name: "Total users", detail: "12,482" },
    { name: "Monthly growth", detail: "12%" },
  ] },
  { id: "reports", label: "Reports", icon: BarChart3, section: "insights", rows: [
    { name: "Analytics", detail: "84%" },
    { name: "Automations", detail: "63%" },
    { name: "Integrations", detail: "50%" },
    { name: "Reporting", detail: "42%" },
    { name: "Search", detail: "34%" },
  ] },
  { id: "settings", label: "Settings", icon: Settings, section: "administration", rows: [
    { name: "Workspace visibility", detail: "Private" },
    { name: "Default reporting period", detail: "30 days" },
    { name: "Notifications", detail: "Enabled" },
  ] },
  { id: "integrations", label: "Integrations", icon: Plug, section: "administration", rows: [
    { name: "Calendar", detail: "Available" },
    { name: "Storage", detail: "Available" },
  ] },
  { id: "automations", label: "Automations", icon: Workflow, section: "administration", count: 2, rows: [
    { name: "Weekly report", detail: "Scheduled" },
    { name: "Project summary", detail: "Scheduled" },
  ] },
]

/** The views already open when the dashboard loads. */
export const openViews = ["overview", "reports", "plan"]

export const periods: readonly { id: Period; label: string }[] = [
  { id: "30", label: "Last 30 days" },
  { id: "7", label: "Last 7 days" },
  { id: "90", label: "Last 90 days" },
]

export const metrics: readonly Metric[] = [
  { id: "users", label: "Total users", icon: Users, readings: {
    "30": { value: "12,482", change: "12%", direction: "up", trend: [31, 34, 33, 32, 37, 33, 39, 37, 41, 39, 40, 44] },
    "7": { value: "3,068", change: "4%", direction: "up", trend: [27, 29, 28, 31, 30, 33, 34] },
    "90": { value: "36,789", change: "15%", direction: "up", trend: [22, 25, 24, 28, 31, 30, 34, 37, 36, 40, 43, 46] },
  } },
  { id: "projects", label: "Active projects", icon: Folder, readings: {
    "30": { value: "342", change: "8%", direction: "up", trend: [30, 28, 29, 31, 28, 27, 33, 33, 31, 36, 33, 35] },
    "7": { value: "87", change: "3%", direction: "up", trend: [21, 22, 21, 23, 22, 24, 24] },
    "90": { value: "984", change: "11%", direction: "up", trend: [18, 20, 19, 23, 22, 25, 27, 26, 29, 31, 30, 33] },
  } },
  { id: "revenue", label: "Revenue", icon: BarChart3, readings: {
    "30": { value: "$128.4K", change: "23%", direction: "up", trend: [26, 28, 30, 32, 27, 31, 34, 32, 33, 37, 32, 36] },
    "7": { value: "$31.2K", change: "7%", direction: "up", trend: [19, 21, 20, 22, 24, 23, 25] },
    "90": { value: "$371.6K", change: "19%", direction: "up", trend: [20, 22, 25, 24, 28, 30, 29, 33, 35, 34, 38, 41] },
  } },
  { id: "uptime", label: "Uptime", icon: HeartPulse, readings: {
    "30": { value: "99.9%", change: "0.1%", direction: "up", trend: [99.9, 99.9, 99.9, 99.9, 99.9, 99.9, 99.9, 99.9] },
    "7": { value: "100%", change: "0.2%", direction: "up", trend: [100, 100, 100, 100, 100, 100, 100] },
    "90": { value: "99.8%", change: "0.1%", direction: "up", trend: [99.8, 99.8, 99.8, 99.8, 99.8, 99.8, 99.8, 99.8] },
  } },
]

const monthly = (values: readonly number[]) => values.map((value, month) => ({ time: Date.UTC(2026, month, 1), value }))

export const growth: Record<SeriesId, { label: string; points: { time: number; value: number }[] }> = {
  users: { label: "Users", points: monthly([22000, 31000, 43000, 63000, 51000, 71000, 77000, 84000, 103000, 103000, 111000, 128000]) },
  projects: { label: "Projects", points: monthly([44, 64, 93, 127, 112, 163, 191, 215, 249, 260, 301, 342]) },
}

export const features = [
  { id: "analytics", label: "Analytics", value: 84 },
  { id: "automations", label: "Automations", value: 63 },
  { id: "integrations", label: "Integrations", value: 50 },
  { id: "reporting", label: "Reporting", value: 42 },
  { id: "search", label: "Search", value: 34 },
]

export const events = [
  { id: "project", person: "Mina Okafor", text: "Mina Okafor created a project", dateTime: "2026-12-03T11:58:00Z", relativeTime: "2 minutes ago", unread: true },
  { id: "settings", person: "Jonas Weber", text: "Jonas Weber updated workspace settings", dateTime: "2026-12-03T11:48:00Z", relativeTime: "12 minutes ago", unread: false },
  { id: "invite", person: "Priya Raman", text: "Priya Raman invited 3 teammates", dateTime: "2026-12-03T11:00:00Z", relativeTime: "1 hour ago", unread: false },
]

export const setupTasks = [
  { id: "profile", label: "Create your profile", done: true },
  { id: "invite", label: "Invite a teammate", done: true },
  { id: "connect", label: "Connect an integration", done: false },
  { id: "customize", label: "Customize your workspace", done: false },
  { id: "project", label: "Create your first project", done: false },
]

export const suggestions = [
  { id: "summarize", label: "Summarize this page" },
  { id: "explain", label: "Explain this chart" },
  { id: "tasks", label: "List open tasks" },
]

export const team = ["Avery Quinn", "Mina Okafor", "Jonas Weber", "Priya Raman"]

export type DashboardData = {
  workspace: { name: string; version: string; status: string }
  account: { name: string }
  links: readonly { label: string; href: string }[]
  sections: readonly Section[]
  views: readonly View[]
  /** The views already open when the dashboard loads. */
  openViews: readonly string[]
  periods: readonly { id: Period; label: string }[]
  metrics: readonly Metric[]
  growth: Record<SeriesId, { label: string; points: { time: number; value: number }[] }>
  features: readonly { id: string; label: string; value: number }[]
  events: readonly { id: string; person: string; text: string; dateTime: string; relativeTime: string; unread: boolean }[]
  setupTasks: readonly { id: string; label: string; done: boolean }[]
  suggestions: readonly { id: string; label: string }[]
  team: readonly string[]
}

export const sampleData: DashboardData = {
  workspace, account, links, sections, views, openViews, periods, metrics, growth, features, events, setupTasks, suggestions, team,
}

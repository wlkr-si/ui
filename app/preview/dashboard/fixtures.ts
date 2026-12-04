// Worst-case, empty and single-item data for the Dashboard template, in its own DashboardData shape.
import {
  Activity, BarChart3, Folder, HeartPulse, House, Inbox, Layers, ListTodo, NotebookPen, Plug, Settings, ShieldCheck, Star, UserRound, Users, Workflow,
} from "lucide-react"
import { sampleData, type DashboardData, type Metric, type View } from "@/registry/templates/dashboard/data"

const monthly = (values: readonly number[]) => values.map((value, month) => ({ time: Date.UTC(2026, month, 1), value }))

const people = [
  "Aleksandra Wiśniewska-Kowalczyk",
  "Christopher Alexander Montgomery III",
  "Jo",
  "Đặng Thị Ngọc Hân",
  "王秀英",
  "🦊 Fox",
  "👩🏽‍💻 Priya",
  "María José de la Cruz y Fernández",
  "dana",
  "  Sam   Lee ",
  "Ólafur Darri Ólafsson",
  "Seán O'Brien-Ó Súilleabháin",
]

const worstViews: View[] = [
  { id: "overview", label: "Overview", title: "Northwind Industries Holdings, platform operations overview for the enterprise onboarding programme", icon: Layers, section: "workspace" },
  { id: "inbox", label: "Inbox", icon: Inbox, section: "workspace", count: 1284, rows: [
    { name: "bartholomew.fitzgerald@northwind-industries-holdings.example.com", detail: "Unread" },
    { name: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf", detail: "Invitation expired 12 days ago" },
    { name: "J", detail: "1" },
    { name: "<script>alert(1)</script>", detail: "&amp;" },
  ] },
  { id: "followups", label: "Customer onboarding follow-ups from enterprise accounts", icon: Folder, section: "workspace", count: 1, rows: [
    { name: "IMG_20250914_183022_HDR_portrait_edited_edited.HEIC", detail: "$12,345,678.90" },
    { name: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved", detail: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f" },
  ] },
  { id: "activity", label: "Activity", icon: Activity, section: "workspace", count: 0, rows: [] },
  { id: "plan", label: "Benachrichtigungseinstellungen", icon: Star, section: "workspace", favorite: true, rows: [
    { name: "Paramètres de confidentialité et de sécurité", detail: "In progress" },
  ] },
  { id: "priorities", label: "Senior Product Design Engineer, Platform Infrastructure", icon: ListTodo, section: "workspace", favorite: true, count: 99999, rows: [
    { name: "Line one\nLine two", detail: "Open" },
  ] },
  { id: "research", label: "Research notes", icon: NotebookPen, section: "workspace", favorite: true, rows: [
    { name: "Discovery interviews", detail: "Draft" },
  ] },
  { id: "team", label: "Team", icon: Users, section: "directory", count: 1284, rows: people.map(name => ({ name, detail: "Senior Product Design Engineer, Platform Infrastructure" })) },
  { id: "customers", label: "Customers", icon: UserRound, section: "directory", rows: [
    { name: "first.last+billing-notifications@example.com", detail: "Active" },
  ] },
  { id: "reports", label: "Reports", icon: BarChart3, section: "insights", rows: [
    { name: "Analytics", detail: "142%" },
  ] },
  { id: "settings", label: "Paramètres de confidentialité et de sécurité", icon: Settings, section: "administration", rows: [
    { name: "Workspace visibility", detail: "Private" },
  ] },
  { id: "integrations", label: "Integrations", icon: Plug, section: "administration", rows: [
    { name: "Calendar", detail: "Available" },
  ] },
  { id: "automations", label: "Automations", icon: Workflow, section: "administration", count: 2, rows: [
    { name: "Weekly report", detail: "Scheduled" },
  ] },
]

const flat = (value: number, length: number) => Array.from({ length }, () => value)

const worstMetrics: Metric[] = [
  { id: "users", label: "Monthly recurring revenue after refunds and chargebacks", icon: Users, readings: {
    "30": { value: "$12,345,678.90", change: "1,284%", direction: "up", trend: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12345678] },
    "7": { value: "1,000,000", change: "0%", direction: "flat", trend: [5] },
    "90": { value: "0", change: "-100%", direction: "down", trend: [] },
  } },
  { id: "projects", label: "Active projects", icon: Folder, readings: {
    "30": { value: "-42.5", change: "-3%", direction: "down", trend: [33, 31, 29, 25, 22, 18, 16, 11, 9, 6, 4, -2] },
    "7": { value: "1", change: "0.30000000000000004%", direction: "up", trend: [1, 1] },
    "90": { value: "984", change: "11%", direction: "up", trend: [18, 20, 19, 23, 22, 25, 27, 26, 29, 31, 30, 33] },
  } },
  { id: "revenue", label: "Rev", icon: BarChart3, readings: {
    "30": { value: "$128.4K", change: "23%", direction: "up", trend: [26, 28, 30, 32, 27, 31, 34, 32, 33, 37, 32, 36] },
    "7": { value: "$31.2K", change: "7%", direction: "up", trend: [19, 21, 20, 22, 24, 23, 25] },
    "90": { value: "$371.6K", change: "19%", direction: "up", trend: [20, 22, 25, 24, 28, 30, 29, 33, 35, 34, 38, 41] },
  } },
  { id: "uptime", label: "Uptime", icon: HeartPulse, readings: {
    "30": { value: "99.99999%", change: "0.1%", direction: "up", trend: flat(99.9, 8) },
    "7": { value: "100%", change: "0.2%", direction: "up", trend: flat(100, 7) },
    "90": { value: "99.8%", change: "0.1%", direction: "up", trend: flat(99.8, 8) },
  } },
  { id: "tickets", label: "Open support tickets awaiting a reply", icon: Inbox, readings: {
    "30": { value: "1,284", change: "18%", direction: "up", tone: "danger", trend: [2, 4, 3, 7, 9, 12, 15, 21, 30, 44, 61, 80] },
    "7": { value: "312", change: "4%", direction: "up", trend: [27, 29, 28, 31, 30, 33, 34] },
    "90": { value: "3,850", change: "15%", direction: "up", trend: [22, 25, 24, 28, 31, 30, 34, 37, 36, 40, 43, 46] },
  } },
]

export const worstData: DashboardData = {
  workspace: { name: "Northwind Industries Holdings", version: "v12.4.0-rc.3+build.20261203", status: "Syncing 1,284 changes from the shared drive" },
  account: { name: "Aleksandra Wiśniewska-Kowalczyk" },
  links: [
    { label: "Components", href: "https://ui.wlkr.si/components" },
    { label: "Paramètres de confidentialité et de sécurité", href: "https://example.com/privacy" },
    { label: "Status", href: "https://example.com/status" },
    { label: "Benachrichtigungseinstellungen", href: "https://example.com/notifications" },
  ],
  sections: [
    { id: "workspace", label: "Workspace", icon: House },
    { id: "directory", label: "People and customer directory", icon: Users },
    { id: "insights", label: "Insights", icon: BarChart3 },
    { id: "administration", label: "Administration, compliance and security", icon: ShieldCheck },
  ],
  views: worstViews,
  openViews: ["overview", "inbox", "followups", "plan", "priorities", "team", "customers", "settings", "reports", "activity"],
  periods: [
    { id: "30", label: "Last 30 days compared with the same period last year" },
    { id: "7", label: "Last 7 days" },
    { id: "90", label: "Last 90 days" },
  ],
  metrics: worstMetrics,
  growth: {
    users: { label: "Monthly recurring revenue after refunds and chargebacks", points: monthly([0, 0, 1200, 0, 12345678, 9800000, 12345678.9, 11000000, 0, 4000000, 12000000, 12345678]) },
    projects: { label: "Projects", points: monthly([-40, -12, 0, 3, 1, 0, -2, 5, 1, 0, -1, 2]) },
  },
  features: [
    { id: "a", label: "Customer onboarding follow-ups from enterprise accounts", value: 142 },
    { id: "b", label: "Benachrichtigungseinstellungen", value: 100 },
    { id: "c", label: "Analytics", value: 99.99999 },
    { id: "d", label: "Search", value: 0 },
    { id: "e", label: "Refunds", value: -12 },
    { id: "f", label: "王秀英的报告", value: 0.30000000000000004 },
    { id: "g", label: "Reporting", value: 42 },
    { id: "h", label: "Automations", value: 63 },
    { id: "i", label: "Integrations", value: 50 },
    { id: "j", label: "Exports", value: 12 },
    { id: "k", label: "Dashboards", value: 7 },
    { id: "l", label: "Webhooks", value: 1 },
  ],
  events: [
    { id: "1", person: "Aleksandra Wiśniewska-Kowalczyk", text: "Aleksandra Wiśniewska-Kowalczyk invited bartholomew.fitzgerald@northwind-industries-holdings.example.com to Customer onboarding follow-ups from enterprise accounts", dateTime: "2026-12-03T11:59:59Z", relativeTime: "Just now", unread: true },
    { id: "2", person: "Christopher Alexander Montgomery III", text: "Christopher Alexander Montgomery III renamed IMG_20250914_183022_HDR_portrait_edited_edited.HEIC", dateTime: "2025-12-03T11:00:00Z", relativeTime: "11 months ago", unread: true },
    { id: "3", person: "Jo", text: "Jo commented", dateTime: "2026-12-03T11:00:00Z", relativeTime: "1 hour ago", unread: false },
    { id: "4", person: "🦊 Fox", text: "🦊 Fox closed 1 task", dateTime: "2026-12-02T11:00:00Z", relativeTime: "Yesterday", unread: false },
    { id: "5", person: "王秀英", text: "王秀英更新了工作区设置并邀请了三位新同事加入项目", dateTime: "2026-12-01T11:00:00Z", relativeTime: "2 days ago", unread: false },
    { id: "6", person: "", text: "<b>Someone</b> &amp; **nobody** changed settings", dateTime: "1970-01-01T00:00:00Z", relativeTime: "56 years ago", unread: false },
    { id: "7", person: "Đặng Thị Ngọc Hân", text: "Đặng Thị Ngọc Hân đã cập nhật báo cáo hàng quý", dateTime: "2026-11-01T11:00:00Z", relativeTime: "1 month ago", unread: false },
    { id: "8", person: "👩🏽‍💻 Priya", text: "👩🏽‍💻 Priya exported 1,284 rows", dateTime: "2026-11-01T11:00:00Z", relativeTime: "1 month ago", unread: false },
  ],
  setupTasks: [
    { id: "1", label: "Connect the Benachrichtigungseinstellungen integration for bartholomew.fitzgerald@northwind-industries-holdings.example.com", done: true },
    { id: "2", label: "Jo", done: false },
    { id: "3", label: "Paramètres de confidentialité et de sécurité", done: false },
    ...Array.from({ length: 9 }, (_, index) => ({ id: `extra-${index}`, label: `Review onboarding step ${index + 4}`, done: index % 3 === 0 })),
  ],
  suggestions: [
    { id: "1", label: "Summarize every unresolved comment on Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf" },
    { id: "2", label: "Benachrichtigungseinstellungenzusammenfassung" },
    { id: "3", label: "Go" },
  ],
  team: [...people, "Konstantin Oberhauser-Wettstein", "J", "نور الهدى عبد الرحمن"],
}

export const emptyData: DashboardData = {
  workspace: { name: "", version: "", status: "" },
  account: { name: "" },
  links: [],
  sections: [{ id: "workspace", label: "Workspace", icon: House }],
  views: [{ id: "overview", label: "Overview", icon: Layers, section: "workspace" }],
  openViews: [],
  periods: sampleData.periods,
  metrics: [],
  growth: { users: { label: "Users", points: [] }, projects: { label: "Projects", points: [] } },
  features: [],
  events: [],
  setupTasks: [],
  suggestions: [],
  team: [],
}

export const oneData: DashboardData = {
  ...sampleData,
  links: sampleData.links.slice(0, 1),
  sections: sampleData.sections.slice(0, 1),
  views: [
    sampleData.views[0],
    { id: "inbox", label: "Inbox", icon: Inbox, section: "workspace", count: 1, rows: [{ name: "Project update", detail: "Unread" }] },
  ],
  openViews: ["overview"],
  metrics: sampleData.metrics.slice(0, 1).map(metric => ({ ...metric, readings: { ...metric.readings, "30": { value: "1", change: "1%", direction: "up", trend: [1] } } })),
  growth: { users: { label: "Users", points: monthly([1]) }, projects: { label: "Projects", points: monthly([1]) } },
  features: [{ id: "one", label: "Analytics", value: 1 }],
  events: sampleData.events.slice(0, 1),
  setupTasks: sampleData.setupTasks.slice(0, 1),
  suggestions: sampleData.suggestions.slice(0, 1),
  team: sampleData.team.slice(0, 1),
}

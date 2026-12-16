"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Activity, BarChart3, Bell, CircleHelp, Folder, House, Inbox, LayoutGrid, Plug, Settings, Sparkles, Star, UserPlus, Users } from "lucide-react"
import { ActionList } from "@/registry/wlkr/action-list"
import { AppHeader, AppHeaderAccount, AppHeaderTool } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Avatar } from "@/registry/wlkr/avatar"
import { Button } from "@/registry/wlkr/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Checklist } from "@/registry/wlkr/checklist"
import { CommandMenu } from "@/registry/wlkr/command-menu"
import { NavRail, NavRailLink } from "@/registry/wlkr/nav-rail"
import { Popover } from "@/registry/wlkr/popover"
import { Shortcut } from "@/registry/wlkr/shortcut"
import { SidePanel } from "@/registry/wlkr/side-panel"
import { Sidebar, type SidebarGroup } from "@/registry/wlkr/sidebar"
import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"

const sections = [
  { id: "home", label: "Home", icon: <House />, href: "#home" },
  { id: "directory", label: "Directory", icon: <Users />, href: "#directory" },
  { id: "insights", label: "Insights", icon: <BarChart3 />, href: "#insights" },
]

const groups: SidebarGroup[] = [
  { id: "pages", items: [
    { id: "overview", label: "Overview", icon: <House />, href: "#overview" },
    { id: "inbox", label: "Inbox", icon: <Inbox />, href: "#inbox", count: 4 },
    { id: "projects", label: "Projects", icon: <Folder />, href: "#projects" },
    { id: "activity", label: "Activity", icon: <Activity />, href: "#activity" },
  ] },
  { id: "favorites", label: "Favorites", collapsible: true, items: [
    { id: "plan", label: "Quarterly plan", icon: <Star />, href: "#plan" },
    { id: "priorities", label: "Priority list", icon: <Star />, href: "#priorities" },
    { id: "research", label: "Research notes", icon: <Star />, href: "#research" },
  ] },
]

const pages = groups.flatMap(group => group.items)

const metrics = [["Total users", "12,482"], ["Active projects", "342"], ["Revenue", "$128.4K"], ["Uptime", "99.9%"]]

const events = [
  { name: "Mina Okafor", text: "created a project", time: "2m" },
  { name: "Jonas Weber", text: "changed workspace settings", time: "12m" },
  { name: "Priya Raman", text: "invited three teammates", time: "1h" },
]

const caption = "text-[length:var(--wlkr-text-xs)] text-[var(--wlkr-content-secondary)]"
const well = "rounded-[var(--wlkr-radius-md)] bg-[var(--wlkr-fill-subtle)]"
// A metric tile: a tighter inset and a small gap between its label and figure.
const metric = "p-[var(--wlkr-space-4)] [--wlkr-card-gap:var(--wlkr-space-1)]"

// The header's search slot leaves a field its own width, so the search stretches to fill it.
const layout = stylex.create({ search: { width: "100%" } })

/** The whole frame with placeholder content. `fullScreen` fills the window and owns the page's main landmark. */
export function AppShellDemo({ fullScreen = false }: { fullScreen?: boolean }) {
  const [section, setSection] = React.useState("home")
  const [page, setPage] = React.useState("overview")
  const [tasks, setTasks] = React.useState([
    { id: "profile", label: "Create your profile", done: true },
    { id: "invite", label: "Invite a teammate", done: true },
    { id: "connect", label: "Connect an integration", done: false },
    { id: "project", label: "Create your first project", done: false },
  ])
  const current = pages.find(item => item.id === page) ?? pages[0]

  return <AppShell
    height={fullScreen ? undefined : 600}
    mainAs={fullScreen ? "main" : "div"}
    header={<AppHeader
      home={{ label: "Northline", href: "#overview", icon: <LayoutGrid />, onSelect: () => setPage("overview") }}
      search={<CommandMenu
        variant="inline"
        xstyle={layout.search}
        label="Search workspace"
        placeholder="Search workspace"
        hotkey={fullScreen ? "k" : false}
        items={pages.map(item => ({ id: item.id, label: item.label, group: "Pages", onSelect: () => setPage(item.id) }))}
      />}
      tools={<>
        <Popover align="end" title="Keyboard shortcuts" trigger={<AppHeaderTool label="Help"><CircleHelp aria-hidden="true" /></AppHeaderTool>}>
          <div className="grid grid-cols-[1fr_auto] items-center gap-[var(--wlkr-space-2)]">
            <span>Search</span><Shortcut keys="mod+k" size="sm" />
            <span>Move between tools</span><Shortcut keys="right" size="sm" />
            <span>Dismiss</span><Shortcut keys="escape" size="sm" />
          </div>
        </Popover>
        <Popover align="end" title="Notifications" trigger={<AppHeaderTool label="Notifications" unread="2 unread"><Bell aria-hidden="true" /></AppHeaderTool>}>
          Mina mentioned you in Quarterly plan. The weekly export is ready.
        </Popover>
      </>}
      account={<Popover flush align="end" aria-label="Account" trigger={<AppHeaderAccount name="Avery Quinn" />}>
        <div className="grid">
          <div className="px-[var(--wlkr-control-px-md)] py-[var(--wlkr-space-2)]">
            <div className="font-[var(--wlkr-weight-medium)]">Avery Quinn</div>
            <div className={caption}>Workspace owner</div>
          </div>
          <Button variant="ghost" align="start">Profile</Button>
          <Button variant="ghost" align="start">Sign out</Button>
        </div>
      </Popover>}
    />}
    rail={<NavRail
      items={sections}
      current={section}
      onSelect={setSection}
      end={<NavRailLink label="Settings" icon={<Settings />} href="#settings" current={section === "settings"} onClick={() => setSection("settings")} />}
    />}
    sidebar={<Sidebar title="Workspace" groups={groups} current={page} onSelect={setPage} />}
    panel={<SidePanel>
      <Card>
        <CardHeader><CardTitle>Get started</CardTitle></CardHeader>
        <CardContent>
          <Checklist progressLabel="Setup tasks" items={tasks.map(task => ({
            ...task,
            onCheckedChange: (done: boolean) => setTasks(list => list.map(item => item.id === task.id ? { ...item, done } : item)),
          }))} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Assistant</CardTitle></CardHeader>
        <CardContent>
          <ActionList aria-label="Suggestions" items={[
            { id: "summary", label: "Summarize this page", icon: <Sparkles />, onSelect: () => {} },
            { id: "tasks", label: "List open tasks", icon: <Sparkles />, onSelect: () => {} },
          ]} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Workspace team</CardTitle></CardHeader>
        <CardContent className="grid gap-[var(--wlkr-space-2)]">
          <Button variant="secondary"><UserPlus aria-hidden="true" />Invite teammate</Button>
          <Button variant="ghost"><Plug aria-hidden="true" />Add integration</Button>
        </CardContent>
      </Card>
    </SidePanel>}
    statusBar={<StatusBar status={<StatusDot status="idle" size="sm" truncate>Sample data</StatusDot>} meta="v1.0">
      {fullScreen ? <StatusBarLink href="#reference">Reference</StatusBarLink> : <StatusBarLink href="/preview/app-shell">Full screen</StatusBarLink>}
      <Popover side="top" align="end" title="Keyboard shortcuts" trigger={<StatusBarLink>Shortcuts</StatusBarLink>}>
        <div className="flex items-center justify-between gap-[var(--wlkr-space-3)]">Search<Shortcut keys="mod+k" size="sm" /></div>
      </Popover>
    </StatusBar>}
  >
    <div className="flex min-h-[var(--wlkr-control-h-md)] flex-wrap items-center justify-between gap-[var(--wlkr-space-3)]">
      <h1 className="m-0 text-[length:var(--wlkr-text-2xl)] font-[var(--wlkr-weight-semibold)] leading-tight">{current.label}</h1>
      <Button variant="secondary">Last 30 days</Button>
    </div>
    <div className="@container">
      <div className="grid grid-cols-2 gap-[var(--wlkr-space-3)] @2xl:grid-cols-4">
        {metrics.map(([label, value]) => <Card key={label} className={metric}>
          <span className={caption}>{label}</span>
          <span className="font-[family-name:var(--wlkr-font-mono)] text-[length:var(--wlkr-text-2xl)] tabular-nums">{value}</span>
        </Card>)}
      </div>
    </div>
    <Card>
      <CardHeader><CardTitle>Growth over time</CardTitle></CardHeader>
      <CardContent><div className={`h-48 ${well}`} role="img" aria-label="Chart placeholder" /></CardContent>
    </Card>
    <Card>
      <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
      <CardContent>
        <ul className="m-0 list-none p-0">
          {events.map(event => <li key={event.name} className="flex items-center gap-[var(--wlkr-space-3)] border-[var(--wlkr-border-subtle)] py-[var(--wlkr-space-2)] not-first:border-t">
            <Avatar name={event.name} size="xs" aria-hidden="true" />
            <span className="min-w-0 flex-1">{event.name} {event.text}</span>
            <span className={caption}>{event.time}</span>
          </li>)}
        </ul>
      </CardContent>
    </Card>
  </AppShell>
}

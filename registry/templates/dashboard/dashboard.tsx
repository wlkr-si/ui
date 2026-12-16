"use client"

import * as stylex from "@stylexjs/stylex"
import * as React from "react"
import { CircleHelp, LayoutGrid, LogOut, Plus, Settings, Sparkles, Users } from "lucide-react"
import { AppHeader, AppHeaderAccount, AppHeaderTool } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Button } from "@/registry/wlkr/button"
import { CommandMenu } from "@/registry/wlkr/command-menu"
import { Menu } from "@/registry/wlkr/menu"
import { NavRail } from "@/registry/wlkr/nav-rail"
import { Popover } from "@/registry/wlkr/popover"
import { Sidebar, type SidebarItem } from "@/registry/wlkr/sidebar"
import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"
import { Tabs, TabsEndLabel } from "@/registry/wlkr/tabs"
import { ContextPanel } from "./context-panel"
import { sampleData, type DashboardData, type View } from "./data"
import { ListView } from "./list-view"
import { Overview } from "./overview"
import { ShortcutList } from "./shortcuts"

/** The header search fills its slot. */
const fill = stylex.create({ search: { width: "100%" } })

function sidebarItem({ id, label, icon: Icon, count }: View): SidebarItem {
  return { id, label, icon: <Icon />, count }
}

export function Dashboard({ data = sampleData }: { data?: DashboardData }) {
  const { account, links, openViews, sections, views, workspace } = data
  const find = (id: string) => views.find(view => view.id === id) ?? views[0]
  const sectionName = (view: View) => sections.find(section => section.id === view.section)?.label
  const [open, setOpen] = React.useState<readonly string[]>(openViews.length ? openViews : [views[0].id])
  const [current, setCurrent] = React.useState(open[0])
  const draft = React.useRef<HTMLInputElement>(null)
  const view = find(current)
  const section = sections.find(item => item.id === view.section) ?? sections[0]
  const closed = views.filter(item => !open.includes(item.id))

  const show = (id: string) => {
    setOpen(list => list.includes(id) ? list : [...list, id])
    setCurrent(id)
  }

  return <AppShell
    flush
    header={<AppHeader
      home={{ label: workspace.name, href: "#overview", icon: <LayoutGrid />, onSelect: event => { event.preventDefault(); show("overview") } }}
      search={<CommandMenu
        xstyle={fill.search}
        variant="inline"
        label="Search workspace"
        placeholder="Search workspace…"
        items={views.map(item => ({ id: item.id, label: item.label, group: sectionName(item), onSelect: () => show(item.id) }))}
      />}
      tools={<>
        <Popover align="end" title="Keyboard shortcuts" trigger={<AppHeaderTool label="Help"><CircleHelp aria-hidden="true" /></AppHeaderTool>}>
          <ShortcutList />
        </Popover>
        <AppHeaderTool label="Ask the assistant" onClick={() => draft.current?.focus()}><Sparkles aria-hidden="true" /></AppHeaderTool>
      </>}
      account={<Menu
        label="Account"
        trigger={<AppHeaderAccount name={account.name} />}
        items={[
          { id: "settings", label: "Workspace settings", icon: <Settings />, onSelect: () => show("settings") },
          { id: "team", label: "Team members", icon: <Users />, onSelect: () => show("team") },
          { id: "line", type: "separator" },
          { id: "out", label: "Sign out", icon: <LogOut /> },
        ]}
      />}
    />}
    rail={<NavRail
      items={sections.map(({ id, label, icon: Icon }) => ({ id, label, icon: <Icon /> }))}
      current={section.id}
      onSelect={id => { const first = views.find(item => item.section === id); if (first) show(first.id) }}
    />}
    sidebar={<Sidebar
      title={section.label}
      current={current}
      onSelect={show}
      groups={[
        { id: section.id, items: views.filter(item => item.section === section.id && !item.favorite).map(sidebarItem) },
        { id: "favorites", label: "Favorites", collapsible: true, items: views.filter(item => item.favorite).map(sidebarItem) },
      ]}
    />}
    panel={<ContextPanel data={data} draftRef={draft} onViewTeam={() => show("team")} />}
    statusBar={<StatusBar status={<StatusDot status="idle" size="sm" truncate>{workspace.status}</StatusDot>} meta={workspace.version}>
      {links.map(link => <StatusBarLink key={link.href} href={link.href}>{link.label}</StatusBarLink>)}
      <Popover side="top" align="end" title="Keyboard shortcuts" trigger={<StatusBarLink>Keyboard shortcuts</StatusBarLink>}>
        <ShortcutList />
      </Popover>
    </StatusBar>}
  >
    <Tabs
      flush
      variant="views"
      aria-label="Open views"
      value={current}
      onValueChange={setCurrent}
      onClose={id => setOpen(list => list.filter(item => item !== id))}
      end={<Menu
        label="Open a view"
        size="sm"
        trigger={<Button variant="secondary" size="sm" disabled={closed.length === 0}><Plus aria-hidden="true" /><TabsEndLabel>New tab</TabsEndLabel></Button>}
        items={closed.map(({ id, label, icon: Icon }) => ({ id, label, icon: <Icon />, onSelect: () => show(id) }))}
      />}
      items={open.map(id => {
        const item = find(id)
        const Icon = item.icon
        return {
          value: id,
          label: item.label,
          icon: <Icon />,
          closable: open.length > 1,
          panel: item.rows ? <ListView view={item} /> : <Overview data={data} title={item.title ?? item.label} onViewReports={() => show("reports")} />,
        }
      })}
    />
  </AppShell>
}

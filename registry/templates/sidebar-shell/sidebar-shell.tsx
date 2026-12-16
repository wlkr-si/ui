"use client"

import * as stylex from "@stylexjs/stylex"
import * as React from "react"
import { LayoutGrid, LogOut, Plus, Settings, UserRound } from "lucide-react"
import { AppHeader, AppHeaderAccount } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Button } from "@/registry/wlkr/button"
import { CommandMenu } from "@/registry/wlkr/command-menu"
import { Crumbs } from "@/registry/wlkr/crumbs"
import { EmptyState } from "@/registry/wlkr/empty-state"
import { Menu } from "@/registry/wlkr/menu"
import { PageHeader, PageLayout } from "@/registry/wlkr/page-layout"
import { Sidebar } from "@/registry/wlkr/sidebar"
import { sampleData, type ShellData } from "./data"

/** The header search fills its slot: CommandMenu keeps its own width unless told otherwise. */
const fill = stylex.create({ search: { width: "100%" } })

/** An app frame to build in: a grouped sidebar that hides on wide screens and becomes a sheet on a phone, a header that says where you are, and an empty page. */
export function SidebarShell({ data = sampleData }: { data?: ShellData }) {
  const { account, groups, title, workspace } = data
  const pages = groups.flatMap(group => group.pages.map(page => ({ ...page, group })))
  const [current, setCurrent] = React.useState(data.current ?? pages[0]?.id)
  const page = pages.find(item => item.id === current) ?? pages[0]
  const settings = pages.find(item => item.group.id === "settings")

  const trail = page ? [...(page.group.label ? [{ label: page.group.label }] : []), { label: page.label }] : []

  return <AppShell
    collapsible
    navigationTitle={workspace.name}
    header={<AppHeader
      home={{ label: workspace.name, href: workspace.href, icon: <LayoutGrid /> }}
      trail={trail.length > 0 && <Crumbs truncate caret={false} items={trail} />}
      search={<CommandMenu
        xstyle={fill.search}
        variant="inline"
        label="Go to a page"
        placeholder="Go to a page…"
        items={pages.map(item => ({ id: item.id, label: item.label, group: item.group.label, onSelect: () => setCurrent(item.id) }))}
      />}
      account={<Menu
        label="Account"
        align="end"
        trigger={<AppHeaderAccount name={account.name} />}
        items={[
          { id: "profile", label: "Profile", icon: <UserRound /> },
          ...(settings ? [{ id: "settings", label: "Settings", icon: <Settings />, onSelect: () => setCurrent(settings.id) }] : []),
          { id: "line", type: "separator" as const },
          { id: "out", label: "Sign out", icon: <LogOut /> },
        ]}
      />}
    />}
    sidebar={<Sidebar
      title={title}
      current={page?.id}
      onSelect={setCurrent}
      groups={groups.map(group => ({
        id: group.id,
        label: group.label,
        collapsible: group.collapsible,
        defaultOpen: group.defaultOpen,
        items: group.pages.map(({ id, label, icon: Icon, count }) => ({ id, label, icon: <Icon />, count })),
      }))}
    />}
  >
    <PageLayout>
      <PageHeader
        title={page?.label ?? workspace.name}
        actions={<Button variant="secondary" size="sm"><Plus aria-hidden="true" />New</Button>}
      />
      <EmptyState
        bordered
        icon={page ? <page.icon /> : <LayoutGrid />}
        title="This page is yours to fill"
        description="The frame handles navigation, the header and the phone layout. Put the page's own content here."
      />
    </PageLayout>
  </AppShell>
}

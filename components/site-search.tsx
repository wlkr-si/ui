"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"
import type { SearchItem } from "@/lib/search"

/** The header search: the site's pages, every component, chart and block by name, opening where each one lives. */
export function SiteSearch({ items, hotkey = true }: { items: SearchItem[]; hotkey?: boolean }) {
  const router = useRouter()
  const menu = React.useMemo<CommandMenuItem[]>(() => items.map(item => ({
    id: item.id, label: item.label, group: item.group, onSelect: () => router.push(item.href),
  })), [items, router])
  return <CommandMenu variant="inline" items={menu} label="Search the site" placeholder="Search the site…" hotkey={hotkey ? "k" : false} />
}

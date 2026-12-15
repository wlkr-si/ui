"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

/** The header search: every component by name, opening its page. */
export function SiteSearch({ components, hotkey = true }: { components: { slug: string; name: string }[]; hotkey?: boolean }) {
  const router = useRouter()
  const items = React.useMemo<CommandMenuItem[]>(() => components.map(entry => ({
    id: entry.slug, label: entry.name, group: "Components", onSelect: () => router.push("/components/" + entry.slug),
  })), [components, router])
  return <CommandMenu variant="inline" items={items} label="Search components" placeholder="Search components…" hotkey={hotkey ? "k" : false} />
}

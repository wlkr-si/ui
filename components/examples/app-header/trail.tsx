"use client"

import { LayoutGrid } from "lucide-react"
import { AppHeader, AppHeaderAccount } from "@/registry/wlkr/app-header"
import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"

const link = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

export default function AppHeaderTrail() {
  return <AppHeader
    home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }}
    trail={<Crumbs truncate caret={false} renderLink={link} items={[{ label: "Projects", href: "#" }, { label: "Field notes" }]} />}
    account={<AppHeaderAccount name="Avery Quinn" />}
  />
}

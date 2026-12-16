"use client"

import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"

const link = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

export default function CrumbsDefault() {
  return <Crumbs renderLink={link} items={[
    { label: "Northline", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Field notes" },
  ]} />
}

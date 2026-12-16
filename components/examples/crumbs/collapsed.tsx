"use client"

import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"

const link = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

export default function CrumbsCollapsed() {
  return <Crumbs max={3} renderLink={link} items={[
    { label: "studio", href: "#" },
    { label: "projects", href: "#" },
    { label: "pixels", href: "#" },
    { label: "src", href: "#" },
    { label: "dither.ts" },
  ]} />
}

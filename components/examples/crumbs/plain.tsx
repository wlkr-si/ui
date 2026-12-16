"use client"

import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"

const link = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

export default function CrumbsPlain() {
  return <Crumbs caret={false} separator="›" renderLink={link} items={[
    { label: "Settings", href: "#" },
    { label: "Members" },
  ]} />
}

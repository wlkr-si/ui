"use client"

import { Crumbs, type CrumbItem, type CrumbLinkProps } from "@/registry/wlkr/crumbs"

const link = (_item: CrumbItem, props: CrumbLinkProps) => <a {...props} onClick={event => event.preventDefault()} />

export default function CrumbsTruncate() {
  return <div style={{ width: 280, maxWidth: "100%" }}>
    <Crumbs truncate caret={false} renderLink={link} items={[
      { label: "A workspace with a very long name", href: "#" },
      { label: "Projects", href: "#" },
      { label: "Quarterly planning notes for the whole team" },
    ]} />
  </div>
}

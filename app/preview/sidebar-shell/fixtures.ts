import { FileText, Folder, House, Inbox } from "lucide-react"
import type { ShellData } from "@/registry/templates/sidebar-shell/data"

const long = "Quarterly planning notes for the whole operations team, including every regional office and partner"
const unbroken = "averyquinn.operations.northline.workspace@example-company-with-a-long-domain.com"

/** Long labels, an unbroken word, huge counts, many groups and many pages. */
export const worstData: ShellData = {
  workspace: { name: "Northline Operations and Regional Partnerships Workspace", href: "#" },
  account: { name: "Maximiliana Bartholomew-Featherstonehaugh" },
  title: "A sidebar title that is far too long to fit",
  current: "p-long",
  groups: [
    { id: "main", pages: [
      { id: "home", label: "Home", icon: House },
      { id: "inbox", label: "Inbox", icon: Inbox, count: 128934 },
      { id: "unbroken", label: unbroken, icon: FileText },
    ] },
    { id: "projects", label: "Projects shared with every partner organisation in the network", collapsible: true, pages: [
      { id: "p-long", label: long, icon: FileText },
      ...Array.from({ length: 40 }, (_, i) => ({ id: `p${i}`, label: `Project number ${i + 1}`, icon: Folder, count: i % 7 === 0 ? i * 11 : undefined })),
    ] },
    { id: "settings", label: "Settings", collapsible: true, defaultOpen: false, pages: [
      { id: "general", label: "General", icon: House },
    ] },
  ],
}

/** One page, no groups. */
export const oneData: ShellData = {
  workspace: { name: "N", href: "#" },
  account: { name: "A" },
  title: "W",
  groups: [{ id: "main", pages: [{ id: "home", label: "H", icon: House }] }],
}

/** Every group empty. */
export const emptyData: ShellData = {
  workspace: { name: "Northline", href: "#" },
  account: { name: "Avery Quinn" },
  title: "Workspace",
  groups: [{ id: "main", pages: [] }],
}

import { Archive, CalendarDays, CreditCard, FileText, Folder, House, Inbox, ListChecks, Map, Settings, Users, type LucideIcon } from "lucide-react"

export type ShellPage = {
  id: string
  label: string
  icon: LucideIcon
  /** Shown as a badge in the sidebar. Zero is hidden. */
  count?: number
}

export type ShellGroup = {
  id: string
  /** Groups without a label sit at the top and cannot collapse. */
  label?: string
  collapsible?: boolean
  defaultOpen?: boolean
  pages: ShellPage[]
}

export type ShellData = {
  workspace: { name: string; href: string }
  account: { name: string }
  /** Names the sidebar and its landmark. */
  title: string
  groups: ShellGroup[]
  /** The page shown first. Defaults to the first page. */
  current?: string
}

export const sampleData: ShellData = {
  workspace: { name: "Northline", href: "#" },
  account: { name: "Avery Quinn" },
  title: "Workspace",
  current: "field-notes",
  groups: [
    { id: "main", pages: [
      { id: "home", label: "Home", icon: House },
      { id: "inbox", label: "Inbox", icon: Inbox, count: 3 },
      { id: "tasks", label: "My tasks", icon: ListChecks },
      { id: "calendar", label: "Calendar", icon: CalendarDays },
    ] },
    { id: "projects", label: "Projects", collapsible: true, pages: [
      { id: "field-notes", label: "Field notes", icon: FileText },
      { id: "atlas", label: "Atlas redesign", icon: Map },
      { id: "harbour", label: "Harbour launch", icon: Folder },
      { id: "archive", label: "Archive", icon: Archive },
    ] },
    { id: "settings", label: "Settings", collapsible: true, defaultOpen: false, pages: [
      { id: "general", label: "General", icon: Settings },
      { id: "members", label: "Members", icon: Users },
      { id: "billing", label: "Billing", icon: CreditCard },
    ] },
  ],
}

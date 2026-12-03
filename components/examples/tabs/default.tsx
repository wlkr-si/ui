import { Tabs } from "@/registry/wlkr/tabs"

export default function TabsDefault() {
  return <Tabs
    aria-label="Project details"
    className="w-full"
    items={[
      { value: "overview", label: "Overview", panel: <p>Dashboard redesign</p> },
      { value: "activity", label: "Activity", panel: <p>Mina updated the layout.</p> },
      { value: "settings", label: "Settings", panel: <p>Visibility: Workspace</p> },
    ]}
  />
}

import { Tabs } from "@/registry/wlkr/tabs"

export function TabsDemo() {
  return <Tabs
    aria-label="Workspace"
    className="w-full"
    items={[
      { value: "overview", label: "Overview", panel: <p>12 active projects</p> },
      { value: "activity", label: "Activity", panel: <p>Mina published the dashboard.</p> },
    ]}
  />
}

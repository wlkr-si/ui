import { Tabs } from "@/registry/wlkr/tabs"

export default function TabsDisabled() {
  return <Tabs
    aria-label="Release details"
    className="w-full"
    items={[
      { value: "draft", label: "Draft", panel: <p>Release notes</p> },
      { value: "published", label: "Published", disabled: true, panel: null },
      { value: "history", label: "History", panel: <p>Version 0.28.0</p> },
    ]}
  />
}

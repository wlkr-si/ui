import { Button } from "@/registry/wlkr/button"
import { Tabs, type TabsSize } from "@/registry/wlkr/tabs"

const sizes: TabsSize[] = ["xs", "sm", "default", "lg"]

export default function TabsSizes() {
  return <div className="grid w-full gap-[var(--wlkr-space-2)]">
    {sizes.map(size => <div key={size} className="flex min-w-0 items-center gap-[var(--wlkr-space-3)]">
      <Tabs
        aria-label={`${size} tab example`}
        size={size}
        variant="views"
        items={[
          { value: "files", label: "Files", panel: null },
          { value: "notes", label: "Notes", panel: null },
        ]}
      />
      <Button variant="secondary" size={size}>New</Button>
    </div>)}
  </div>
}

import { AppHeader, AppHeaderAccount } from "@/registry/wlkr/app-header"
import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export default function AppHeaderAccountExample() {
  return <AppHeader
    home={{ label: "Northline", href: "#" }}
    account={<Popover flush align="end" aria-label="Account" trigger={<AppHeaderAccount name="Avery Quinn" />}>
      <div style={{ display: "grid" }}>
        <Button variant="ghost" style={{ justifyContent: "flex-start" }}>Profile</Button>
        <Button variant="ghost" style={{ justifyContent: "flex-start" }}>Sign out</Button>
      </div>
    </Popover>}
  />
}

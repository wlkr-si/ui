import { LogOut, Settings, User } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

const rows = [["Profile", User], ["Settings", Settings], ["Sign out", LogOut]] as const

export default function PopoverRows() {
  return <Popover flush aria-label="Account" trigger={<Button variant="secondary">Account</Button>}>
    <div style={{ display: "grid" }}>
      {rows.map(([label, Icon]) => <Button key={label} variant="ghost" style={{ justifyContent: "flex-start" }}><Icon aria-hidden="true" />{label}</Button>)}
    </div>
  </Popover>
}

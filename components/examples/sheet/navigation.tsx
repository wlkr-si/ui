import { ChartNoAxesColumn, House, Inbox, Menu, Settings } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Sheet, SheetClose } from "@/registry/wlkr/sheet"

const links = [["Home", House], ["Inbox", Inbox], ["Reports", ChartNoAxesColumn], ["Settings", Settings]] as const

export default function SheetNavigation() {
  return <Sheet side="left" flush title="Menu" trigger={<Button variant="secondary" size="icon" aria-label="Menu"><Menu aria-hidden="true" /></Button>}>
    <nav aria-label="Main" style={{ display: "grid", gap: "var(--wlkr-space-0_5)" }}>
      {links.map(([label, Icon]) => <SheetClose key={label} asChild>
        <Button asChild variant="ghost" size="lg" style={{ justifyContent: "flex-start" }}><a href="#examples"><Icon aria-hidden="true" />{label}</a></Button>
      </SheetClose>)}
    </nav>
  </Sheet>
}

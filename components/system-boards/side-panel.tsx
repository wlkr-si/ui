import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { SidePanel } from "@/registry/wlkr/side-panel"

const cards = ["Next review", "Owner", "Open items"].map(title => <Card key={title}><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent>Sample</CardContent></Card>)

/** The column, and the same cards given more width, for the System page. */
export default function SidePanelBoard() {
  return <>
    <div className="sys-board-row"><code>column</code><div>
      <SidePanel aria-label="Column example" style={{ height: "auto" }}>{cards}</SidePanel>
    </div></div>
    <div className="sys-board-row"><code>wide</code><div>
      <SidePanel aria-label="Wide example" style={{ width: "100%", height: "auto", borderLeft: 0 }}>{cards}</SidePanel>
    </div></div>
  </>
}

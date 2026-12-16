import * as stylex from "@stylexjs/stylex"
import TabsDefault from "@/components/examples/tabs/default"
import TabsViews from "@/components/examples/tabs/views"
import TabsSizes from "@/components/examples/tabs/sizes"
import TabsDisabled from "@/components/examples/tabs/disabled"
import { Tabs } from "@/registry/wlkr/tabs"

const layout = stylex.create({ narrow: { width: "24rem", maxWidth: "100%" } })

export default function TabsBoard() {
  return <>
    <div className="sys-board-row"><code>page tabs</code><div><TabsDefault /></div></div>
    <div className="sys-board-row"><code>open views</code><div><TabsViews /></div></div>
    <div className="sys-board-row"><code>control sizes</code><div><TabsSizes /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><TabsDisabled /></div></div>
    <div className="sys-board-row"><code>long label and overflow</code><div>
      <Tabs variant="views" aria-label="Long views" xstyle={layout.narrow} items={[
        { value: "follow-ups", label: "Customer onboarding follow-ups from enterprise accounts", panel: null },
        { value: "activity", label: "Activity", panel: null },
        { value: "reports", label: "Quarterly reports", panel: null },
      ]} />
    </div></div>
  </>
}

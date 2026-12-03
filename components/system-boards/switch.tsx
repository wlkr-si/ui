import { Switch } from "@/registry/wlkr/switch"

const sizes = ["xs", "sm", "default", "lg"] as const

export default function SwitchBoard() {
  return <>
    <div className="sys-board-row"><code>sizes</code><div>
      {sizes.map(size => <Switch key={size} size={size} defaultChecked>{size === "default" ? "Default" : size.toUpperCase()}</Switch>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Switch>Off</Switch>
      <Switch defaultChecked>On</Switch>
      <Switch aria-invalid>Invalid</Switch>
      <Switch disabled defaultChecked>Disabled</Switch>
    </div></div>
  </>
}

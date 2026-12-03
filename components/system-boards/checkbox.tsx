import { Checkbox } from "@/registry/wlkr/checkbox"

const sizes = ["xs", "sm", "default", "lg"] as const

export default function CheckboxBoard() {
  return <>
    <div className="sys-board-row"><code>sizes</code><div>
      {sizes.map(size => <Checkbox key={size} size={size} defaultChecked>{size === "default" ? "Default" : size.toUpperCase()}</Checkbox>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Checkbox>Unchecked</Checkbox>
      <Checkbox defaultChecked>Checked</Checkbox>
      <Checkbox defaultChecked="indeterminate">Mixed</Checkbox>
      <Checkbox aria-invalid>Invalid</Checkbox>
      <Checkbox disabled defaultChecked>Disabled</Checkbox>
    </div></div>
  </>
}

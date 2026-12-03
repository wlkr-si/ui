import { Input } from "@/registry/wlkr/input"
import { Textarea } from "@/registry/wlkr/textarea"

const sizes = ["xs", "sm", "default", "lg"] as const

export default function TextareaBoard() {
  return <>
    {sizes.map(size => <div key={size} className="sys-board-row"><code>{size}</code><div>
      <Input size={size} className="w-28" aria-label="Subject" placeholder="Subject" />
      <Textarea size={size} rows={1} className="w-32" aria-label="Message" placeholder="Message" />
    </div></div>)}
    <div className="sys-board-row"><code>states</code><div>
      <Textarea rows={2} className="w-36" aria-label="Comment" placeholder="Comment" />
      <Textarea rows={2} className="w-36" aria-label="Invalid comment" aria-invalid />
      <Textarea rows={2} className="w-36" aria-label="Read-only comment" defaultValue="Read-only" readOnly />
      <Textarea rows={2} className="w-36" aria-label="Disabled comment" placeholder="Disabled" disabled />
    </div></div>
  </>
}

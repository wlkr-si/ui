import { Separator } from "@/registry/wlkr/separator"

export default function SeparatorSemantic() {
  return <div className="grid w-full gap-[var(--wlkr-space-2)]">
    <p>Mina updated the layout.</p>
    <Separator decorative={false} />
    <p>Sam approved the changes.</p>
  </div>
}

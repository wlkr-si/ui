import { Separator } from "@/registry/wlkr/separator"

export default function SeparatorHorizontal() {
  return <div className="grid w-full gap-[var(--wlkr-space-2)]">
    <span>Account</span>
    <Separator />
    <span>Workspace</span>
  </div>
}

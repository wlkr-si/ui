import { Avatar, type AvatarSize } from "@/registry/wlkr/avatar"
import { Button } from "@/registry/wlkr/button"

const sizes: AvatarSize[] = ["xs", "sm", "default", "lg"]

export default function AvatarSizes() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-4)]">
    {sizes.map(size => <div key={size} className="flex items-center gap-[var(--wlkr-space-2)]">
      <Avatar name="Mina Chen" size={size} />
      <Button variant="secondary" size={size}>Invite</Button>
    </div>)}
  </div>
}

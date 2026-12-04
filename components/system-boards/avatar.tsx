import AvatarImage from "@/components/examples/avatar/image"
import AvatarInitials from "@/components/examples/avatar/initials"
import AvatarFallback from "@/components/examples/avatar/fallback"
import AvatarSizes from "@/components/examples/avatar/sizes"
import AvatarGroup from "@/components/examples/avatar/group"
import { Avatar, AvatarGroup as LimitedAvatarGroup } from "@/registry/wlkr/avatar"

export default function AvatarBoard() {
  return <>
    <div className="sys-board-row"><code>image</code><div><AvatarImage /></div></div>
    <div className="sys-board-row"><code>initials</code><div><AvatarInitials /></div></div>
    <div className="sys-board-row"><code>image fallback</code><div><AvatarFallback /></div></div>
    <div className="sys-board-row"><code>control sizes</code><div><AvatarSizes /></div></div>
    <div className="sys-board-row"><code>stacked group</code><div><AvatarGroup /></div></div>
    <div className="sys-board-row"><code>group limit</code><div>
      <LimitedAvatarGroup aria-label="Limited project members" max={2}>
        <Avatar name="Mina Chen" size="sm" />
        <Avatar name="Sam Lee" size="sm" />
        <Avatar name="Priya Raman" size="sm" />
        <Avatar name="Avery Quinn" size="sm" />
      </LimitedAvatarGroup>
    </div></div>
  </>
}

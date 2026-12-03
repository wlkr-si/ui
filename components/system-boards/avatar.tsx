import AvatarImage from "@/components/examples/avatar/image"
import AvatarInitials from "@/components/examples/avatar/initials"
import AvatarFallback from "@/components/examples/avatar/fallback"
import AvatarSizes from "@/components/examples/avatar/sizes"
import AvatarGroup from "@/components/examples/avatar/group"

export default function AvatarBoard() {
  return <>
    <div className="sys-board-row"><code>image</code><div><AvatarImage /></div></div>
    <div className="sys-board-row"><code>initials</code><div><AvatarInitials /></div></div>
    <div className="sys-board-row"><code>image fallback</code><div><AvatarFallback /></div></div>
    <div className="sys-board-row"><code>control sizes</code><div><AvatarSizes /></div></div>
    <div className="sys-board-row"><code>stacked group</code><div><AvatarGroup /></div></div>
  </>
}

import { Avatar, AvatarGroup } from "@/registry/wlkr/avatar"

export function AvatarDemo() {
  return <div className="flex justify-center">
    <AvatarGroup aria-label="Project members">
      <Avatar name="Mina Chen" />
      <Avatar name="Sam Lee" />
      <Avatar name="Alex Rivera" />
    </AvatarGroup>
  </div>
}

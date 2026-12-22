import { Avatar, AvatarGroup } from "@/registry/wlkr/avatar"

export default function AvatarStack() {
  return <AvatarGroup aria-label="Project members">
    <Avatar name="WLKR.SI" src="/wlkr-mark.svg" tone="brand" />
    <Avatar name="Mina Chen" />
    <Avatar name="Sam Lee" />
    <Avatar name="Alex Rivera" />
  </AvatarGroup>
}

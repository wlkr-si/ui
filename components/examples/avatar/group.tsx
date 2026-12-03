import { Avatar, AvatarGroup } from "@/registry/wlkr/avatar"

export default function AvatarStack() {
  return <AvatarGroup aria-label="Project members">
    <Avatar name="WLKR Labs" src="/wlkr-mark.svg" style={{ background: "var(--wlkr-brand)" }} />
    <Avatar name="Mina Chen" />
    <Avatar name="Sam Lee" />
    <Avatar name="Alex Rivera" />
  </AvatarGroup>
}

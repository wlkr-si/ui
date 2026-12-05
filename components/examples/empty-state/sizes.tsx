import { Users } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { EmptyState } from "@/registry/wlkr/empty-state"

export default function EmptyStateSizes() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-4)", inlineSize: "100%", maxInlineSize: "32rem" }}>
      <EmptyState
        bordered
        size="sm"
        icon={<Users />}
        title="No members in this team"
        description="Invite people to share its projects."
        actions={<Button size="sm">Invite members</Button>}
      />
      <EmptyState
        bordered
        icon={<Users />}
        title="No members in this team"
        description="Invite people to share its projects."
        actions={<Button>Invite members</Button>}
      />
    </div>
  )
}

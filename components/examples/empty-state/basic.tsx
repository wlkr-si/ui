import { Inbox } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { EmptyState } from "@/registry/wlkr/empty-state"

export default function EmptyStateBasic() {
  return (
    <EmptyState
      icon={<Inbox />}
      title="No issues assigned"
      description="Issues assigned to you show up here, newest first."
      actions={<Button>New issue</Button>}
    />
  )
}

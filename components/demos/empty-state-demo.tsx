import { FolderPlus, Plus } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { EmptyState } from "@/registry/wlkr/empty-state"

export function EmptyStateDemo() {
  return (
    <div style={{ inlineSize: "100%", maxInlineSize: "20rem" }}>
      <EmptyState
        bordered
        size="sm"
        icon={<FolderPlus />}
        title="No projects yet"
        description="Group related issues into a project."
        actions={<Button size="sm"><Plus aria-hidden="true" />New project</Button>}
      />
    </div>
  )
}

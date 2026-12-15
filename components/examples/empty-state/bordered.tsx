import { FolderPlus } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { EmptyState } from "@/registry/wlkr/empty-state"

export default function EmptyStateBordered() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-4)", inlineSize: "100%", maxInlineSize: "32rem" }}>
      <EmptyState
        bordered
        icon={<FolderPlus />}
        title="No projects yet"
        description="Group related issues into a project to plan and track them together."
        actions={<>
          <Button>New project</Button>
          <Button variant="secondary">Import from CSV</Button>
        </>}
      />
    </div>
  )
}

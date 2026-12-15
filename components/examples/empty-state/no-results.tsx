import { SearchX } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { EmptyState } from "@/registry/wlkr/empty-state"

export default function EmptyStateNoResults() {
  return (
    <EmptyState
      icon={<SearchX />}
      title="No issues match these filters"
      description="Nothing is open, assigned to you and labelled billing. Try removing a filter."
      actions={<>
        <Button variant="secondary">Clear filters</Button>
        <Button variant="ghost">Search all issues</Button>
      </>}
    />
  )
}

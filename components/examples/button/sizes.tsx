import { ArrowUpRight } from "lucide-react"
import { Button } from "@/registry/wlkr/button"

export default function ButtonSizes() {
  return <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="xs">Extra small</Button>
      <Button variant="secondary" size="icon-xs" aria-label="Open"><ArrowUpRight aria-hidden="true" /></Button>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm">Small</Button>
      <Button variant="secondary" size="icon-sm" aria-label="Open"><ArrowUpRight aria-hidden="true" /></Button>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="secondary">Default</Button>
      <Button variant="secondary" size="icon" aria-label="Open"><ArrowUpRight aria-hidden="true" /></Button>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="lg">Large</Button>
      <Button variant="secondary" size="icon-lg" aria-label="Open"><ArrowUpRight aria-hidden="true" /></Button>
    </div>
  </div>
}

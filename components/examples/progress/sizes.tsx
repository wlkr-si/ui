import { Progress } from "@/registry/wlkr/progress"

export default function ProgressSizes() {
  return <div className="grid w-full gap-[var(--wlkr-space-2)]" style={{ maxInlineSize: 320 }}>
    <Progress size="xs" label="Extra small" value={2} max={5} />
    <Progress size="sm" label="Small" value={2} max={5} />
    <Progress size="default" label="Default" value={2} max={5} />
    <Progress size="lg" label="Large" value={2} max={5} />
  </div>
}

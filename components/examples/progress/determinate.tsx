import { Progress } from "@/registry/wlkr/progress"

export default function ProgressDeterminate() {
  return <div className="grid w-full gap-[var(--wlkr-space-3)]" style={{ maxInlineSize: 320 }}>
    <Progress label="Setup tasks" value={0} max={5} />
    <Progress label="Files uploaded" value={2} max={5} />
    <Progress label="Invitations sent" value={5} max={5} />
  </div>
}

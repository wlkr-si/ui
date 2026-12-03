import { Progress } from "@/registry/wlkr/progress"

export default function ProgressIndeterminate() {
  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <Progress label="Syncing files" />
  </div>
}

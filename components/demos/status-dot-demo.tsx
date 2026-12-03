import { StatusDot } from "@/registry/wlkr/status-dot"

const projects = [
  { name: "Brand Studio", status: "live", word: "Live" },
  { name: "WeatherGoblin", status: "busy", word: "Building" },
  { name: "PatriBible", status: "warning", word: "Degraded" },
  { name: "Contrast", status: "error", word: "Down" },
  { name: "Pixels", status: "idle", word: "Idle" },
] as const

export function StatusDotDemo() {
  return <div className="flex w-full flex-col items-center gap-[var(--wlkr-space-5)] text-[length:var(--wlkr-text-md)]">
    <ul className="flex w-full max-w-[calc(var(--wlkr-space-20)*4)] flex-col gap-[var(--wlkr-space-3)]">
      {projects.map(project => <li key={project.name} className="flex items-baseline justify-between gap-[var(--wlkr-space-4)]">
        <span>{project.name}</span>
        <StatusDot status={project.status} className="text-[var(--wlkr-content-secondary)]">{project.word}</StatusDot>
      </li>)}
    </ul>
    <p>All systems <StatusDot status="live">operational</StatusDot></p>
  </div>
}

"use client"

import { LevelRange } from "@/registry/wlkr/level-range"

const roles = [
  { name: "Planner", levels: ["low", "medium", "high", "max", "ultra"], effort: { min: "high", max: "ultra" } },
  { name: "Builder", levels: ["low", "medium", "high", "max"], effort: { min: "medium", max: "high" } },
  { name: "Reviewer", levels: ["low", "medium", "high"], effort: { min: "low", max: "medium" } },
]

export default function LevelRangeList() {
  return <ul style={{ display: "grid", gap: "var(--wlkr-space-4)", margin: 0, padding: 0, listStyle: "none" }}>
    {roles.map(role => <li key={role.name} style={{ display: "grid", gridTemplateColumns: "6rem minmax(0, 1fr)", fontSize: "var(--wlkr-text-md)", lineHeight: 1.4 }}>
      <span>{role.name}</span>
      <LevelRange label={`${role.name} effort`} levels={role.levels} defaultValue={role.effort} />
    </li>)}
  </ul>
}

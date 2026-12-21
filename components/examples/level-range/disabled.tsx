"use client"

import { LevelRange } from "@/registry/wlkr/level-range"

export default function LevelRangeDisabled() {
  return <LevelRange label="Effort" levels={["low", "medium", "high", "max"]} defaultValue={{ min: "low", max: "medium" }} disabled />
}

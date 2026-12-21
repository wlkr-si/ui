"use client"

import * as React from "react"
import { LevelRange } from "@/registry/wlkr/level-range"

const levels = ["low", "medium", "high", "max"]

export default function LevelRangeDefault() {
  const [effort, setEffort] = React.useState({ min: "medium", max: "high" })
  return <LevelRange label="Effort" levels={levels} value={effort} onValueChange={setEffort} />
}

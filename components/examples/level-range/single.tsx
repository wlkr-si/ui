"use client"

import { LevelRange } from "@/registry/wlkr/level-range"

export default function LevelRangeSingle() {
  return <LevelRange label="Shirt size" levels={["XS", "S", "M", "L", "XL"]} defaultValue={{ min: "M", max: "M" }} />
}

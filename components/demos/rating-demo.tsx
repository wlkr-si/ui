"use client"

import { useState } from "react"
import { Rating } from "@/registry/wlkr/rating"

export function RatingDemo() {
  const [score, setScore] = useState(4)
  return <Rating label="Rate this release" size="lg" step={0.5} value={score} onValueChange={setScore} showValue />
}

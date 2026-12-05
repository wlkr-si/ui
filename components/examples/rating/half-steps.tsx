"use client"

import { useState } from "react"
import { Rating } from "@/registry/wlkr/rating"

export default function RatingHalfSteps() {
  const [score, setScore] = useState(3.5)
  return <Rating label="Support conversation" step={0.5} value={score} onValueChange={setScore} showValue clearable />
}

import type { Metadata } from "next"
import { Suspense } from "react"
import { LevelRangePrototype } from "./prototype"

export const metadata: Metadata = {
  title: "Level range study",
  robots: { index: false, follow: false },
}

export default function LevelRangeStudy() {
  return <Suspense fallback={null}><LevelRangePrototype /></Suspense>
}

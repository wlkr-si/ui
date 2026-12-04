import type { Viewport } from "next"
import { Dashboard } from "./dashboard"

// The frame pads itself for the notch and home bar, so let the page run edge to edge on phones.
export const viewport: Viewport = { viewportFit: "cover", interactiveWidget: "resizes-content" }

export default function DashboardPage() {
  return <Dashboard />
}

import type { Viewport } from "next"
import { SidebarShell } from "./sidebar-shell"

// The frame pads itself for the notch and home bar, so let the page run edge to edge on phones.
export const viewport: Viewport = { viewportFit: "cover", interactiveWidget: "resizes-content" }

export default function SidebarShellPage() {
  return <SidebarShell />
}

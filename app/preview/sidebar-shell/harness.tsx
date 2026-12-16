"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { SidebarShell } from "@/registry/templates/sidebar-shell/sidebar-shell"
import { sampleData } from "@/registry/templates/sidebar-shell/data"
import { emptyData, oneData, worstData } from "./fixtures"

const states = [
  { id: "demo", label: "Demo", data: sampleData },
  { id: "worst", label: "Worst case", data: worstData },
  { id: "one", label: "One", data: oneData },
  { id: "empty", label: "Empty", data: emptyData },
] as const

const bar: React.CSSProperties = {
  position: "fixed", insetInline: 0, bottom: 44, zIndex: 2147483647, display: "flex", justifyContent: "center", pointerEvents: "none",
}
const track: React.CSSProperties = {
  display: "flex", gap: 2, padding: 2, borderRadius: 999, background: "#e5e5e5", boxShadow: "0 1px 4px rgba(0,0,0,.25)",
  font: "12px/1 system-ui, sans-serif", pointerEvents: "auto",
}

export function DataHarness() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const current = states.find(state => state.id === params.get("data")) ?? states[0]

  const choose = (id: string) => {
    const next = new URLSearchParams(params)
    next.set("data", id)
    router.replace(`${pathname}?${next}`, { scroll: false })
  }

  return <>
    <SidebarShell key={current.id} data={current.data} />
    <div style={bar} data-harness>
      <div style={track} role="radiogroup" aria-label="Data">
        {states.map(state => <button
          key={state.id}
          type="button"
          role="radio"
          aria-checked={state.id === current.id}
          onClick={() => choose(state.id)}
          style={{ border: 0, borderRadius: 999, padding: "6px 10px", font: "inherit", cursor: "pointer", color: "#111", background: state.id === current.id ? "#fff" : "transparent" }}
        >{state.label}</button>)}
      </div>
    </div>
  </>
}

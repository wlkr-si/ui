import { CutGlass, wlkrSymbol } from "@/registry/wlkr/cut-glass"

export default function CutGlassSymbol() {
  return <div className="grid h-[380px] w-full place-items-center overflow-clip">
    <CutGlass label="WLKR.SI" shape={wlkrSymbol} className="w-[min(48%,200px)]" />
  </div>
}

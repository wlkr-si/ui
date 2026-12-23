import { CutGlass, wlkrSymbol } from "@/registry/wlkr/cut-glass"

export default function CutGlassFixedLight() {
  return <div className="grid h-[380px] w-full place-items-center overflow-clip">
    <CutGlass label="WLKR.SI" shape={wlkrSymbol} sun={[-0.6, -0.5]} follow={false} className="w-[min(48%,200px)]" />
  </div>
}

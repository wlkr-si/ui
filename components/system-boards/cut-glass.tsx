import { CutGlass, wlkrName, wlkrSymbol } from "@/registry/wlkr/cut-glass"

export default function CutGlassBoard() {
  return <>
    <div className="sys-board-row">
      <code>name</code>
      <div className="w-full py-16"><CutGlass label="WLKR.SI" shape={wlkrName} className="mx-auto max-w-[520px]" /></div>
    </div>
    <div className="sys-board-row">
      <code>symbol</code>
      <div className="w-full py-16"><CutGlass label="WLKR.SI" shape={wlkrSymbol} className="mx-auto max-w-[160px]" /></div>
    </div>
  </>
}

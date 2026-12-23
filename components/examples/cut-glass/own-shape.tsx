import { CutGlass } from "@/registry/wlkr/cut-glass"

const leaf = {
  width: 40,
  height: 100,
  paths: ["M20 0C44 30 44 70 20 100C-4 70 -4 30 20 0Z"],
}

export default function CutGlassOwnShape() {
  return <div className="grid h-[380px] w-full place-items-center overflow-clip">
    <CutGlass label="Leaf" shape={leaf} className="w-[72px]" />
  </div>
}

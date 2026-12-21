import LevelRangeDisabled from "@/components/examples/level-range/disabled"
import LevelRangeList from "@/components/examples/level-range/list"
import LevelRangeSingle from "@/components/examples/level-range/single"
import { LevelRange } from "@/registry/wlkr/level-range"

export default function LevelRangeBoard() {
  return <>
    <div className="sys-board-row"><code>in a list</code><div><LevelRangeList /></div></div>
    <div className="sys-board-row"><code>one step</code><div><LevelRangeSingle /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><LevelRangeDisabled /></div></div>
    <div className="sys-board-row"><code>narrow, long names</code><div style={{ inlineSize: "10rem" }}>
      <LevelRange label="Experience" levels={["Apprentice", "Intermediate", "Professional", "World champion"]} defaultValue={{ min: "Intermediate", max: "World champion" }} />
    </div></div>
    <div className="sys-board-row"><code>right to left</code><div dir="rtl"><LevelRange label="المستوى" levels={["منخفض", "متوسط", "عالٍ", "أقصى"]} defaultValue={{ min: "منخفض", max: "متوسط" }} /></div></div>
  </>
}

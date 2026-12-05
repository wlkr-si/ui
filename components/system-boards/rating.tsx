import { RatingDemo } from "@/components/demos/rating-demo"
import RatingBasic from "@/components/examples/rating/basic"
import RatingHalfSteps from "@/components/examples/rating/half-steps"
import RatingReadOnly from "@/components/examples/rating/read-only"
import RatingSizes from "@/components/examples/rating/sizes"
import { Rating } from "@/registry/wlkr/rating"

export default function RatingBoard() {
  return <>
    <div className="sys-board-row"><code>demo</code><div><RatingDemo /></div></div>
    <div className="sys-board-row"><code>whole</code><div><RatingBasic /></div></div>
    <div className="sys-board-row"><code>half steps</code><div><RatingHalfSteps /></div></div>
    <div className="sys-board-row"><code>read only</code><div><RatingReadOnly /></div></div>
    <div className="sys-board-row"><code>sizes</code><div><RatingSizes /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><Rating label="Locked rating" defaultValue={2} disabled /></div></div>
  </>
}

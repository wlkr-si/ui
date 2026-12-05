import { Rating } from "@/registry/wlkr/rating"

const sizes = ["xs", "sm", "default", "lg"] as const

export default function RatingSizes() {
  return (
    <div className="grid justify-items-start gap-2">
      {sizes.map((size) => (
        <Rating key={size} label={`Rating, ${size}`} size={size} defaultValue={3} showValue />
      ))}
    </div>
  )
}

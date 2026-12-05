import { Rating } from "@/registry/wlkr/rating"

const scores = [
  { name: "Onboarding", value: 4.7 },
  { name: "Search", value: 3.9 },
  { name: "Billing", value: 2.4 },
]

export default function RatingReadOnly() {
  return (
    <dl className="grid w-full max-w-xs gap-2">
      {scores.map((score) => (
        <div key={score.name} className="flex items-center justify-between gap-4">
          <dt className="text-sm">{score.name}</dt>
          <dd><Rating label={score.name} value={score.value} size="sm" readOnly showValue /></dd>
        </div>
      ))}
    </dl>
  )
}

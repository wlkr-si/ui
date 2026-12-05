import { BarChart } from "@/registry/wlkr/bar-chart"

const signups = [38, 42, 35, 51, 47, 22, 18, 44, 53, 49, 58, 61, 27, 24, 56, 63, 59, 67, 72, 31, 28, 64, 70, 75, 69, 81, 36, 33, 78, 84]
const days = signups.map((value, i) => ({ label: String(i + 1), value }))

export default function Dense() {
  return <BarChart label="Sign-ups per day in June" data={days} height={180} />
}

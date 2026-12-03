import { Sparkline } from "@/registry/wlkr/sparkline"

const visits = [42, 44, 41, 47, 52, 50, 49, 55, 58, 54, 60, 63]

export default function SparklineFill() {
  return <Sparkline data={visits} label="Visits" fill />
}

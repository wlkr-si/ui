import { BarChart } from "@/registry/wlkr/bar-chart"

const scores = [
  { label: "GPT-5.4 Mini", value: 100 },
  { label: "Claude Opus 4.8", value: 97 },
  { label: "DeepSeek V4 Pro", value: 85 },
  { label: "MiniMax M3.1 Flash", value: 79 },
  { label: "Gemini 4 Hydrogen", value: 71 },
  { label: "Muse Spark 1.3 Contributor", value: 30 },
  { label: "DeepSeek V4.1 Flash 1017", value: 27 },
  { label: "Nemotron 3 Ultra", value: 3 },
]

export default function Sideways() {
  return <BarChart label="Sync score by model" data={scores} orientation="horizontal" max={100} />
}

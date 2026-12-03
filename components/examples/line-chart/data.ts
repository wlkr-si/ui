import type { LineChartSeries } from "@/registry/wlkr/line-chart"

export const signupSeries = [
  {
    id: "organic", label: "Organic", color: 1,
    points: [410, 615, 570, 790, 865, 820, 1065, 1190].map((value, month) => ({ time: Date.UTC(2026, month, 1), value })),
  },
  {
    id: "referrals", label: "Referrals", color: 2,
    points: [235, 330, 285, 440, 380, 535, 490, 670].map((value, month) => ({ time: Date.UTC(2026, month, 1), value })),
  },
] satisfies readonly LineChartSeries[]

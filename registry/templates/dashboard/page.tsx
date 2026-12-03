import { DashboardMetrics } from "./metrics"

export default function DashboardPage() {
  return <main className="min-h-screen bg-(--wlkr-surface-page) p-(--wlkr-space-5) text-(--wlkr-content-primary)">
    <h1 className="mb-(--wlkr-space-5) text-(length:--wlkr-text-3xl) font-(--wlkr-weight-semibold)">Dashboard</h1>
    <DashboardMetrics />
  </main>
}

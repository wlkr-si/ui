import { Button } from "@/registry/wlkr/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { PageColumns, PageHeader, PageLayout } from "@/registry/wlkr/page-layout"

export default function PageLayoutDefault() {
  return <PageLayout>
    <PageHeader title="Overview" actions={<Button variant="secondary">Export</Button>} />
    <PageColumns>
      <Card>
        <CardHeader><CardTitle as="h2">Growth over time</CardTitle></CardHeader>
        <CardContent>12,482 users this month</CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle as="h2">Top features</CardTitle></CardHeader>
        <CardContent>Analytics leads</CardContent>
      </Card>
    </PageColumns>
  </PageLayout>
}

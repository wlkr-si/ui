import { Alert } from "@/registry/wlkr/alert"

export default function AlertTones() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "30rem" }}>
      <Alert title="Scheduled maintenance">The API is read-only on Sunday from 02:00 to 02:30 UTC.</Alert>
      <Alert tone="info" title="Saved views are here">Pin a set of filters to the sidebar and share it with your team.</Alert>
      <Alert tone="success" title="Domain verified">acme.dev now points at the production deployment.</Alert>
      <Alert tone="warning" title="Seats almost full">9 of 10 seats are in use. New invites will wait for a free seat.</Alert>
      <Alert tone="danger" title="Deploy failed">The build for main stopped at the type check step.</Alert>
    </div>
  )
}

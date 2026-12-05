import { SplitPane } from "@/registry/wlkr/split-pane"

function Pane({ title, detail }: { title: string; detail: string }) {
  return (
    <div style={{ padding: "var(--wlkr-space-4)", display: "grid", gap: "var(--wlkr-space-1)" }}>
      <strong style={{ fontSize: "var(--wlkr-text-sm)", fontWeight: "var(--wlkr-weight-semibold)" }}>{title}</strong>
      <span style={{ fontSize: "var(--wlkr-text-sm)", color: "var(--wlkr-content-secondary)" }}>{detail}</span>
    </div>
  )
}

export default function SplitPaneNested() {
  return (
    <div style={{ inlineSize: "100%", blockSize: "22rem" }}>
      <SplitPane
        framed
        defaultSize={30}
        label="Resize project list"
        first={<Pane title="Projects" detail="Checkout redesign, Billing migration, Mobile onboarding" />}
        second={
          <SplitPane
            direction="vertical"
            defaultSize={60}
            label="Resize activity"
            first={<Pane title="Checkout redesign" detail="12 open tasks, 3 in review, shipping on 18 May" />}
            second={<Pane title="Activity" detail="Priya moved Address form to In review" />}
          />
        }
      />
    </div>
  )
}

"use client"

import * as React from "react"
import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

const steps = [
  { value: "connect", title: "Connect a repository", body: "Pick the repository and branch this project deploys from." },
  { value: "configure", title: "Configure the build", body: "Set the build command, output folder and environment values." },
  { value: "invite", title: "Invite the team", body: "Add teammates by email and choose what each of them can change." },
]

export default function AccordionControlled() {
  const [open, setOpen] = React.useState("connect")
  const position = steps.findIndex((step) => step.value === open) + 1

  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "26rem" }}>
      <span style={{ color: "var(--wlkr-content-tertiary)", fontSize: "var(--wlkr-text-xs)", fontVariantNumeric: "tabular-nums" }}>
        {position > 0 ? "Step " + position + " of " + steps.length : "All steps closed"}
      </span>
      <Accordion value={open} onValueChange={setOpen}>
        {steps.map((step) => (
          <AccordionItem key={step.value} value={step.value} title={step.title}>{step.body}</AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

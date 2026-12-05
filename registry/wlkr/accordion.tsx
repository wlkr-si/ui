"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export type AccordionVariant = "plain" | "contained"
type AccordionBaseProps = Omit<React.ComponentProps<"div">, "defaultValue" | "dangerouslySetInnerHTML"> & {
  variant?: AccordionVariant
  collapsible?: boolean
}
export type AccordionSingleProps = AccordionBaseProps & {
  type?: "single"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
export type AccordionMultipleProps = AccordionBaseProps & {
  type: "multiple"
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}
export type AccordionProps = AccordionSingleProps | AccordionMultipleProps
export type AccordionItemProps = Omit<React.ComponentProps<"div">, "title" | "dangerouslySetInnerHTML"> & {
  value: string
  title: React.ReactNode
  meta?: React.ReactNode
  disabled?: boolean
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

const styles = `
.wlkr-accordion {
  --wlkr-accordion-turn: 180deg;
  box-sizing: border-box;
  display: grid;
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
  color: var(--wlkr-content-primary);
}
.wlkr-accordion[data-variant=contained] {
  padding-inline: var(--wlkr-space-4);
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
  box-shadow: var(--wlkr-shadow-raised);
}
.wlkr-accordion-item {
  min-inline-size: 0;
  border-block-end: var(--wlkr-control-border) solid var(--wlkr-border-subtle);
}
.wlkr-accordion-item:last-child { border-block-end: 0; }
.wlkr-accordion-heading { margin: 0; font: inherit; }
.wlkr-accordion-trigger {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--wlkr-space-3);
  inline-size: 100%;
  min-block-size: var(--wlkr-control-h-lg);
  margin: 0;
  padding-block: var(--wlkr-space-3);
  padding-inline: 0;
  border: 0;
  border-radius: var(--wlkr-radius-sm);
  background: none;
  color: inherit;
  font-family: inherit;
  font-size: var(--wlkr-text-sm);
  font-weight: var(--wlkr-weight-medium);
  line-height: 1.4;
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.wlkr-accordion-trigger:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-accordion-trigger:disabled { opacity: var(--wlkr-disabled-opacity); cursor: not-allowed; }
.wlkr-accordion-title { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }
.wlkr-accordion-meta {
  flex: none;
  color: var(--wlkr-content-tertiary);
  font-size: var(--wlkr-text-xs);
  font-weight: var(--wlkr-weight-regular);
  font-variant-numeric: tabular-nums;
}
.wlkr-accordion-chevron {
  flex: none;
  inline-size: var(--wlkr-control-icon-md);
  block-size: var(--wlkr-control-icon-md);
  color: var(--wlkr-content-tertiary);
  transition: rotate var(--wlkr-duration-base) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-accordion-item[data-state=open] > .wlkr-accordion-heading .wlkr-accordion-chevron {
  rotate: var(--wlkr-accordion-turn);
  color: var(--wlkr-content-primary);
}
.wlkr-accordion-trigger:active:not(:disabled) .wlkr-accordion-chevron { transform: scale(var(--wlkr-press-scale)); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-accordion-trigger:hover:not(:disabled) .wlkr-accordion-chevron { color: var(--wlkr-content-primary); }
}
/* The panel is a one-row grid, so the row can animate between nothing and the content's own height. */
.wlkr-accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-accordion-item[data-state=open] > .wlkr-accordion-panel { grid-template-rows: 1fr; }
.wlkr-accordion-clip { min-block-size: 0; overflow: hidden; }
.wlkr-accordion-content {
  padding-block-end: var(--wlkr-space-4);
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-sm);
  line-height: 1.5;
  opacity: 0;
  transition: opacity var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-accordion-item[data-state=open] > .wlkr-accordion-panel > .wlkr-accordion-clip > .wlkr-accordion-content { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .wlkr-accordion-panel, .wlkr-accordion-content, .wlkr-accordion-chevron { transition: none; }
  .wlkr-accordion-trigger:active:not(:disabled) .wlkr-accordion-chevron { transform: none; }
}
`

type AccordionContextValue = { open: readonly string[]; toggle: (value: string) => void }
const AccordionContext = React.createContext<AccordionContextValue | null>(null)

const triggerSelector = "[data-wlkr-accordion-trigger]"
const toList = (value: string | string[] | undefined): string[] => value === undefined || value === "" ? [] : Array.isArray(value) ? value : [value]

export function Accordion({ type = "single", value, defaultValue, onValueChange, collapsible = true, variant = "plain", className, children, onKeyDown, ...props }: AccordionProps) {
  const [internal, setInternal] = React.useState<string[]>(() => toList(defaultValue))
  const controlled = value !== undefined
  const open = controlled ? toList(value) : internal

  const toggle = (item: string) => {
    const isOpen = open.includes(item)
    let next: string[]
    if (type === "multiple") next = isOpen ? open.filter((entry) => entry !== item) : [...open, item]
    else if (!isOpen) next = [item]
    else if (collapsible) next = []
    else return
    if (!controlled) setInternal(next)
    const notify = onValueChange as ((value: string | string[]) => void) | undefined
    notify?.(type === "multiple" ? next : next[0] ?? "")
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const root = event.currentTarget
    const target = event.target
    if (!(target instanceof HTMLButtonElement) || !target.matches(triggerSelector) || target.closest(".wlkr-accordion") !== root) return
    const triggers = Array.from(root.querySelectorAll<HTMLButtonElement>(triggerSelector)).filter((trigger) => !trigger.disabled && trigger.closest(".wlkr-accordion") === root)
    const index = triggers.indexOf(target)
    const last = triggers.length - 1
    let next: number
    if (event.key === "ArrowDown") next = index >= last ? 0 : index + 1
    else if (event.key === "ArrowUp") next = index <= 0 ? last : index - 1
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = last
    else return
    event.preventDefault()
    triggers[next]?.focus()
  }

  return <>
    <style href="wlkr-accordion" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-accordion", className)} data-variant={variant} onKeyDown={handleKeyDown}>
      <AccordionContext value={{ open, toggle }}>{children}</AccordionContext>
    </div>
  </>
}

export function AccordionItem({ value, title, meta, disabled, headingLevel = 3, className, children, ...props }: AccordionItemProps) {
  const id = React.useId()
  const context = React.useContext(AccordionContext)
  if (!context) throw new Error("AccordionItem must be rendered inside Accordion.")
  const open = context.open.includes(value)
  const triggerId = id + "-trigger"
  const panelId = id + "-panel"
  const Heading = ("h" + headingLevel) as "h2" | "h3" | "h4" | "h5" | "h6"

  return <div {...props} className={cn("wlkr-accordion-item", className)} data-state={open ? "open" : "closed"} data-disabled={disabled || undefined}>
    <Heading className="wlkr-accordion-heading">
      <button
        type="button"
        id={triggerId}
        className="wlkr-accordion-trigger"
        data-wlkr-accordion-trigger=""
        aria-expanded={open}
        aria-controls={panelId}
        disabled={disabled}
        onClick={() => context.toggle(value)}
      >
        <span className="wlkr-accordion-title">{title}</span>
        {meta != null && <span className="wlkr-accordion-meta">{meta}</span>}
        <ChevronDown className="wlkr-accordion-chevron" aria-hidden="true" />
      </button>
    </Heading>
    <div id={panelId} className="wlkr-accordion-panel" role="region" aria-labelledby={triggerId} inert={!open}>
      <div className="wlkr-accordion-clip">
        <div className="wlkr-accordion-content">{children}</div>
      </div>
    </div>
  </div>
}

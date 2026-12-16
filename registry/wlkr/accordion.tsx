"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ChevronDown } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, space, text, weight } from "./tokens.stylex"

export type AccordionVariant = "plain" | "contained"
type AccordionBaseProps = Omit<React.ComponentProps<"div">, "defaultValue" | "dangerouslySetInnerHTML" | "style"> & {
  variant?: AccordionVariant
  collapsible?: boolean
  /** Where the accordion sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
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
export type AccordionItemProps = Omit<React.ComponentProps<"div">, "title" | "dangerouslySetInnerHTML" | "style"> & {
  value: string
  title: React.ReactNode
  meta?: React.ReactNode
  disabled?: boolean
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Where the section sits in its layout. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: { boxSizing: "border-box", display: "grid", inlineSize: "100%", minInlineSize: 0, fontFamily: "inherit", color: color.contentPrimary },
  contained: {
    paddingInline: space[4],
    backgroundColor: color.surfaceRaised,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.xl,
  },
  item: {
    minInlineSize: 0,
    borderBlockEndWidth: { default: control.border, ":last-child": 0 },
    borderBlockEndStyle: { default: "solid", ":last-child": "none" },
    borderBlockEndColor: { default: color.borderSubtle, ":last-child": "currentColor" },
  },
  heading: { margin: 0, fontFamily: "inherit", fontSize: "inherit", fontStyle: "inherit", fontWeight: "inherit", lineHeight: "inherit" },
  trigger: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: space[3],
    inlineSize: "100%",
    minBlockSize: control.hLg,
    margin: 0,
    // space-2_5 above and below the title, as shadcn's accordion trigger (py-2.5).
    paddingBlock: space["2_5"],
    paddingInline: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: "transparent",
    color: "inherit",
    fontFamily: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: 1.4,
    textAlign: "start",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  blocked: { opacity: faded.opacity, cursor: "not-allowed" },
  title: { flex: "1", minInlineSize: 0, overflowWrap: "anywhere" },
  meta: { flex: "none", color: color.contentTertiary, fontSize: text.xs, fontWeight: weight.regular, fontVariantNumeric: "tabular-nums" },
  chevron: {
    flex: "none",
    inlineSize: control.iconMd,
    blockSize: control.iconMd,
    color: color.contentTertiary,
    transitionProperty: { default: "rotate, transform, color", [media.reducedMotion]: "none" },
    transitionDuration: `${duration.base}, ${duration.fast}, ${duration.fast}`,
    transitionTimingFunction: ease.out,
  },
  /** Hovering and pressing the header reach the chevron, unless the section is disabled. */
  chevronLive: {
    color: { default: color.contentTertiary, [media.hover]: { default: color.contentTertiary, [stylex.when.ancestor(":hover")]: color.contentPrimary } },
    // The reduced-motion rule outranks the ancestor condition, so it turns the press off.
    transform: { default: null, [stylex.when.ancestor(":active")]: `scale(${press.scale})`, [media.reducedMotion]: "none" },
  },
  /** Open turns the chevron over. */
  chevronOpen: { rotate: "180deg", color: color.contentPrimary },
  /** The panel is a one-row grid, so the row can animate between nothing and the height of its content. */
  panel: {
    display: "grid",
    gridTemplateRows: "0fr",
    transitionProperty: { default: "grid-template-rows", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  panelOpen: { gridTemplateRows: "1fr" },
  clip: { minBlockSize: 0, overflow: "hidden" },
  content: {
    paddingBlockEnd: space["2_5"],
    color: color.contentSecondary,
    fontSize: text.md,
    lineHeight: 1.5,
    opacity: 0,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  contentOpen: { opacity: 1 },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

type AccordionContextValue = { open: readonly string[]; toggle: (value: string) => void }
const AccordionContext = React.createContext<AccordionContextValue | null>(null)

const rootSelector = "[data-wlkr-accordion]"
const triggerSelector = "[data-wlkr-accordion-trigger]"
const toList = (value: string | string[] | undefined): string[] => value === undefined || value === "" ? [] : Array.isArray(value) ? value : [value]

export function Accordion({ type = "single", value, defaultValue, onValueChange, collapsible = true, variant = "plain", className, xstyle, children, onKeyDown, ...props }: AccordionProps) {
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
    if (!(target instanceof HTMLButtonElement) || !target.matches(triggerSelector) || target.closest(rootSelector) !== root) return
    const triggers = Array.from(root.querySelectorAll<HTMLButtonElement>(triggerSelector)).filter((trigger) => !trigger.disabled && trigger.closest(rootSelector) === root)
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

  return <div {...props} {...withClass(stylex.props(styles.root, variant === "contained" && styles.contained, xstyle), className)} data-wlkr-accordion="" data-variant={variant} onKeyDown={handleKeyDown}>
    <AccordionContext value={{ open, toggle }}>{children}</AccordionContext>
  </div>
}

export function AccordionItem({ value, title, meta, disabled, headingLevel = 3, className, xstyle, children, ...props }: AccordionItemProps) {
  const id = React.useId()
  const context = React.useContext(AccordionContext)
  if (!context) throw new Error("AccordionItem must be rendered inside Accordion.")
  const open = context.open.includes(value)
  const triggerId = id + "-trigger"
  const panelId = id + "-panel"
  const Heading = ("h" + headingLevel) as "h2" | "h3" | "h4" | "h5" | "h6"

  return <div {...props} {...withClass(stylex.props(styles.item, xstyle), className)} data-state={open ? "open" : "closed"} data-disabled={disabled || undefined}>
    <Heading {...stylex.props(styles.heading)}>
      <button
        type="button"
        id={triggerId}
        {...stylex.props(stylex.defaultMarker(), styles.trigger, disabled && styles.blocked)}
        data-wlkr-accordion-trigger=""
        aria-expanded={open}
        aria-controls={panelId}
        disabled={disabled}
        onClick={() => context.toggle(value)}
      >
        <span {...stylex.props(styles.title)}>{title}</span>
        {meta != null && <span {...stylex.props(styles.meta)}>{meta}</span>}
        <ChevronDown {...stylex.props(styles.chevron, !disabled && styles.chevronLive, open && styles.chevronOpen)} aria-hidden="true" />
      </button>
    </Heading>
    <div id={panelId} {...stylex.props(styles.panel, open && styles.panelOpen)} role="region" aria-labelledby={triggerId} inert={!open}>
      <div {...stylex.props(styles.clip)}>
        <div {...stylex.props(styles.content, open && styles.contentOpen)}>{children}</div>
      </div>
    </div>
  </div>
}

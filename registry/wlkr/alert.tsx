"use client"

import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Bell, CircleCheck, Info, OctagonAlert, TriangleAlert, X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, press, radius, space, text, weight } from "./tokens.stylex"

export type AlertTone = "neutral" | "info" | "success" | "warning" | "danger"
export type AlertProps = Omit<React.ComponentProps<"div">, "title" | "style"> & {
  tone?: AlertTone
  title?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
  onDismiss?: () => void
  dismissLabel?: string
  /** "overlay" when the alert floats over other content, such as a refusal over a canvas. */
  surface?: "raised" | "overlay"
  /** Where the alert sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Alert has. Everything else comes from the tokens. */
const local = {
  /** The rule along the leading edge that carries the tone. */
  rule: "2px",
  leading: 1.45,
}

const styles = stylex.create({
  overlay: { backgroundColor: color.surfaceOverlay },
  root: {
    position: "relative",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "flex-start",
    gap: space[3],
    inlineSize: "100%",
    minInlineSize: 0,
    paddingBlock: space[3],
    paddingInlineStart: `calc(${space[4]} + ${local.rule})`,
    paddingInlineEnd: space[4],
    overflow: "hidden",
    backgroundColor: color.surfaceRaised,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontSize: text.md,
    lineHeight: local.leading,
    textAlign: "start",
    // The rule carries the tone along the leading edge; the icon repeats it so colour is never the only cue.
    "::before": {
      content: "''",
      position: "absolute",
      insetBlock: 0,
      insetInlineStart: 0,
      inlineSize: local.rule,
      backgroundColor: color.contentSecondary,
    },
  },
  ruleInfo: { "::before": { backgroundColor: color.brand } },
  ruleSuccess: { "::before": { backgroundColor: color.success } },
  ruleWarning: { "::before": { backgroundColor: color.warning } },
  ruleDanger: { "::before": { backgroundColor: color.danger } },

  icon: {
    "--wlkr-icon-size": control.iconMd,
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    blockSize: `calc(${text.md} * ${local.leading})`,
    color: color.contentSecondary,
  },
  inkInfo: { color: color.brand },
  inkSuccess: { color: color.success },
  inkWarning: { color: color.warning },
  inkDanger: { color: color.danger },

  body: { display: "grid", rowGap: space["0_5"], flex: "1", minInlineSize: 0, overflowWrap: "anywhere" },
  title: { color: color.contentPrimary, fontWeight: weight.medium },
  description: { color: color.contentSecondary },
  action: { display: "flex", flexWrap: "wrap", gap: space[2], marginBlockStart: space[2] },

  dismiss: {
    "--wlkr-icon-size": control.iconXs,
    position: "relative",
    appearance: "none",
    display: "inline-grid",
    flex: "none",
    placeItems: "center",
    inlineSize: control.hXs,
    blockSize: control.hXs,
    marginBlock: `calc(${space["0_5"]} * -1)`,
    marginInlineEnd: `calc(${space["0_5"]} * -1)`,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    // Under a fine pointer a press is also a hover, and the hover fill shows through it.
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    color: { default: color.contentTertiary, ":active": color.contentPrimary, [media.hover]: { default: null, ":hover": color.contentPrimary } },
    fontFamily: "inherit",
    cursor: "pointer",
    transitionProperty: { default: "background-color, color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    // A larger touch target than the visible square.
    "::after": {
      content: "''",
      position: "absolute",
      inset: `calc(${space[2]} * -1)`,
    },
  },
})

const toneRule = { neutral: null, info: styles.ruleInfo, success: styles.ruleSuccess, warning: styles.ruleWarning, danger: styles.ruleDanger } as const
const toneInk = { neutral: null, info: styles.inkInfo, success: styles.inkSuccess, warning: styles.inkWarning, danger: styles.inkDanger } as const

const toneIcons: Record<AlertTone, React.ReactNode> = {
  neutral: <Bell />,
  info: <Info />,
  success: <CircleCheck />,
  warning: <TriangleAlert />,
  danger: <OctagonAlert />,
}

/** An inline callout: a tone rule and icon, a title, a description, an action slot and an optional dismiss button. */
export function Alert({ tone = "neutral", surface = "raised", title, icon, action, onDismiss, dismissLabel = "Dismiss", className, xstyle, children, ...props }: AlertProps) {
  const sx = stylex.props(styles.root, surface === "overlay" && styles.overlay, toneRule[tone], xstyle)
  return (
    <div role={tone === "danger" ? "alert" : "status"} {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      {icon !== null && <span {...stylex.props(styles.icon, toneInk[tone])} data-wlkr-icons="" aria-hidden="true">{icon ?? toneIcons[tone]}</span>}
      <div {...stylex.props(styles.body)}>
        {title != null && <div {...stylex.props(styles.title)}>{title}</div>}
        {children != null && <div {...stylex.props(styles.description)}>{children}</div>}
        {action != null && <div {...stylex.props(styles.action)}>{action}</div>}
      </div>
      {onDismiss && (
        <button type="button" {...stylex.props(styles.dismiss)} data-wlkr-icons="" aria-label={dismissLabel} onClick={onDismiss}>
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

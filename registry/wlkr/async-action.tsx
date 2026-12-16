"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowUpRight, Check, X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, focus, media, space, text, weight } from "./tokens.stylex"

export type AsyncActionProps = {
  action: () => Promise<unknown>
  children: React.ReactNode
  pendingLabel?: string
  successLabel?: string
  errorLabel?: string
  failureLabel?: string
  disabled?: boolean
  /** Added to the wrapper after its own classes, which win any conflict. */
  className?: string
  /** Where the action sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only AsyncAction has. Everything else comes from the tokens. */
const local = {
  /** A full touch target tall. */
  target: "44px",
  /** 20px lines at the 14px size. */
  leading: "20px",
  stateMin: "24px",
  ring: "5px",
  /** The pending label stays readable under the pixel mask. */
  faint: 0.72,
  /** Two 3px squares on an 8px tile, offset by half a tile on each beat. */
  pixels: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Crect width='3' height='3' fill='white'/%3E%3Crect x='4' y='4' width='3' height='3' fill='white'/%3E%3C/svg%3E")`,
  tile: "8px 8px",
  shift: "4px 4px",
  low: 0.35,
  beat: "2800ms",
}

/** The pixel mask steps half a tile and back while the promise is pending. */
const reconstruct = stylex.keyframes({
  "0%, 100%": { maskPosition: "0 0", opacity: local.low },
  "50%": { maskPosition: local.shift, opacity: 1 },
})

const styles = stylex.create({
  root: { position: "relative", display: "inline-flex", maxWidth: "100%", verticalAlign: "middle" },
  /** Every state shares one grid cell, so the button keeps the width of the widest. */
  button: {
    display: "inline-grid",
    gridTemplateAreas: "'state'",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: space[2],
    height: local.target,
    minHeight: local.target,
    maxWidth: "100%",
    paddingBlock: 0,
    paddingInline: space[3],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    color: { default: "inherit", ":hover": color.contentSecondary },
    fontFamily: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    whiteSpace: "nowrap",
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  disabled: { opacity: faded.opacity, pointerEvents: "none" },
  /** Pending blocks presses but stays at full strength. */
  pending: { opacity: 1, pointerEvents: "none" },
  state: {
    gridArea: "state",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: space["2_5"],
    minHeight: local.stateMin,
    whiteSpace: "normal",
    textAlign: "left",
  },
  hidden: { visibility: "hidden", pointerEvents: "none" },
  icon: { width: control.iconMd, height: control.iconMd, flexShrink: 0, pointerEvents: "none" },
  /** Keeps the pending label in line with the idle label after the arrow. */
  spacer: { visibility: "hidden" },
  success: { color: color.success },
  error: { color: color.danger },
  pendingLabel: { position: "relative", display: "inline-block" },
  pendingBase: { opacity: { default: local.faint, [media.reducedMotion]: 1 } },
  pendingPixels: {
    position: "absolute",
    inset: 0,
    display: { default: null, [media.reducedMotion]: "none" },
    pointerEvents: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a mask from local
    maskImage: local.pixels,
    // eslint-disable-next-line @stylexjs/valid-styles -- as above
    maskSize: local.tile,
    maskRepeat: "repeat",
    animationName: { default: reconstruct, [media.reducedMotion]: "none" },
    animationDuration: local.beat,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
  sr: { position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: 0 },
})

/** One promise at a time. All labels share a reserved slot, so feedback never moves the page. */
export function AsyncAction({ action, children, pendingLabel = "Saving…", successLabel = "Saved", errorLabel = "Could not save. Try again.", failureLabel = "Try again", disabled = false, className, xstyle }: AsyncActionProps) {
  const [state, setState] = React.useState<"idle" | "pending" | "success" | "error">("idle")
  const locked = React.useRef(false)
  const mounted = React.useRef(true)
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  async function run() {
    if (locked.current) return
    locked.current = true
    setState("pending")
    try { await action(); if (mounted.current) setState("success") }
    catch { if (mounted.current) setState("error") }
    finally { locked.current = false }
  }
  const pending = state === "pending"
  const slot = (shown: boolean) => stylex.props(styles.state, !shown && styles.hidden)
  const sx = stylex.props(styles.root, xstyle)
  return (
    <span {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <button type="button" {...stylex.props(styles.button, (disabled || pending) && styles.disabled, pending && styles.pending)} onClick={run} disabled={disabled || pending} aria-busy={pending}>
        <span {...slot(state === "idle")} aria-hidden={state !== "idle"}><ArrowUpRight aria-hidden="true" {...stylex.props(styles.icon)} />{children}</span>
        <span {...slot(pending)} aria-hidden={!pending}><ArrowUpRight aria-hidden="true" {...stylex.props(styles.icon, styles.spacer)} /><span {...stylex.props(styles.pendingLabel)}><span {...stylex.props(styles.pendingBase)}>{pendingLabel}</span><span {...stylex.props(styles.pendingPixels)} aria-hidden="true">{pendingLabel}</span></span></span>
        <span {...slot(state === "success")} aria-hidden={state !== "success"}><Check aria-hidden="true" {...stylex.props(styles.icon, styles.success)} />{successLabel}</span>
        <span {...slot(state === "error")} aria-hidden={state !== "error"}><X aria-hidden="true" {...stylex.props(styles.icon, styles.error)} />{failureLabel}</span>
      </button>
      <span role="status" {...stylex.props(styles.sr)}>{state === "error" ? errorLabel : state === "success" ? successLabel : pending ? pendingLabel : ""}</span>
    </span>
  )
}

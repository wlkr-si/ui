"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, focus, space, text, weight, media } from "./tokens.stylex"

export type CopyCommandProps = {
  /** The text shown and written to the clipboard. */
  command: string
  /** "sm" sets the command in the small text size, for commands inside running prose. */
  size?: "md" | "sm"
  /** Added to the root after its own classes, which win any conflict. */
  className?: string
  /** Where the line sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only CopyCommand has. Everything else comes from the tokens. */
const local = {
  /** A full touch target. */
  target: "44px",
  /** 20px lines at the 14px size. */
  leading: "20px",
  /** The command's focus ring sits closer than the button's. */
  lineRing: "3px",
  buttonRing: "5px",
  /** The icon's own 24-unit box, so each mark turns about its centre. */
  pivot: "12px 12px",
  away: "scale(.65) rotate(-12deg)",
  home: "scale(1) rotate(0)",
}

const styles = stylex.create({
  /** The small size keeps the 20-on-14 proportion of the default line. */
  commandSm: { fontSize: text.xs, lineHeight: "calc(20 / 14)" },
  root: { position: "relative", display: "flex", minWidth: 0, alignItems: "center", gap: space[4] },
  /** A keyboard-focusable line that scrolls sideways, so a failed copy never hides the command. */
  command: {
    minWidth: 0,
    flex: "1",
    overflowX: "auto",
    paddingBlock: space[3],
    fontSize: text.md,
    lineHeight: local.leading,
    whiteSpace: "pre",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.lineRing },
  },
  button: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: space[2],
    width: local.target,
    height: local.target,
    minHeight: local.target,
    padding: 0,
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
    outlineOffset: { default: null, ":focus-visible": local.buttonRing },
  },
  busy: { opacity: faded.opacity, pointerEvents: "none" },
  icon: { width: control.iconMd, height: control.iconMd, overflow: "visible", flexShrink: 0, pointerEvents: "none" },
  /** Copy, done and failed share the icon slot and swap with a small turn. */
  mark: {
    transformOrigin: local.pivot,
    transitionProperty: { default: "opacity, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: "ease",
  },
  // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a transform from local
  shown: { opacity: 1, transform: local.home },
  // eslint-disable-next-line @stylexjs/valid-styles -- as above
  gone: { opacity: 0, transform: local.away },
  success: { color: color.success },
  error: { color: color.danger },
  sr: { position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: 0 },
})

/** A fixed-slot copy control. Feedback is visual in the icon and announced off-screen. */
export function CopyCommand({ command, size = "md", className, xstyle }: CopyCommandProps) {
  const [state, setState] = React.useState<"idle" | "copying" | "copied" | "error">("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const mounted = React.useRef(true)
  const locked = React.useRef(false)
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; if (timer.current) clearTimeout(timer.current) } }, [])
  async function copy() {
    if (locked.current) return
    locked.current = true
    if (timer.current) clearTimeout(timer.current)
    setState("copying")
    try {
      await navigator.clipboard.writeText(command)
      if (mounted.current) {
        setState("copied")
        timer.current = setTimeout(() => setState("idle"), 2200)
      }
    } catch { if (mounted.current) setState("error") }
    finally { locked.current = false }
  }
  const sx = stylex.props(styles.root, xstyle)
  const mark = (visible: boolean, tone?: typeof styles.success) => stylex.props(styles.mark, tone, visible ? styles.shown : styles.gone)
  return (
    <div {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <code tabIndex={0} {...stylex.props(styles.command, size === "sm" && styles.commandSm)}>{command}</code>
      <button type="button" {...stylex.props(styles.button, state === "copying" && styles.busy)} onClick={copy} disabled={state === "copying"} aria-label={state === "copied" ? "Command copied; copy again" : state === "error" ? "Copy failed; try again" : "Copy command"}>
        <svg {...stylex.props(styles.icon)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <g {...mark(state === "idle" || state === "copying")}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></g>
          <g {...mark(state === "copied", styles.success)}><path d="m5 12 4 4L19 6" /></g>
          <g {...mark(state === "error", styles.error)}><path d="m6 6 12 12M18 6 6 18" /></g>
        </svg>
      </button>
      <span role="status" {...stylex.props(styles.sr)}>{state === "error" ? "Clipboard unavailable. Select and copy the command, or try again." : state === "copied" ? "Copied to clipboard." : ""}</span>
    </div>
  )
}

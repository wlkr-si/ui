"use client"

import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ToggleGroup, Tooltip } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { useDisplayTheme, type DisplayTheme } from "@/hooks/use-display-theme"
import { color, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type FooterControlsProps = {
  agentHref: string
  storageKey?: string
  /** Added to the root after its own classes, which win any conflict. */
  className?: string
  /** Where the controls sit in their layout: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

// Exact 16 px icon paths from the Vercel footer reference supplied by the user.
// Theme behavior, registry composition, and tooltip integration are WLKR code.
const icons:Record<DisplayTheme|"agent",{d:string;fillRule?:"evenodd";clipRule?:"evenodd"}> = {
  "agent": {
    "d": "M13.76 1.01A2.5 2.5 0 0 1 16 3.5v9a2.5 2.5 0 0 1-2.5 2.5h-11a2.5 2.5 0 0 1-2.49-2.24L0 12.5v-9c0-1.3.98-2.36 2.24-2.49L2.5 1h11zM1.5 12.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V5h-13zm5.25-5.57v4.01h-1.5V6.92zm4 4h-1.5v-4h1.5zm-9-8.43a.25.25 0 0 0-.25.25v1c0 .14.11.25.25.25H3V2.5zM4 2.5V4h1.5V2.5zm2.5 0V4h1.25c.14 0 .25-.11.25-.25v-1a.25.25 0 0 0-.25-.25z"
  },
  "dark": {
    "d": "m6.3 3.3.7.25A4.25 4.25 0 0 0 12.45 9l.96.96-.08.2A5.75 5.75 0 1 1 6.04 2.6zM5.25 4.76a4.24 4.24 0 1 0 6 5.99H11a5.75 5.75 0 0 1-5.75-6M12.5 3.5h1.25V5H12.5v1.25H11V5H9.75V3.5H11V2.25h1.5zM7 3.55l-.7-.25-.26-.7z"
  },
  "light": {
    "d": "M8.75 2v-.75h-1.5V3h1.5V2M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4m0 1.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m.75 1.5v1.75h-1.5V13zM13 7.25h1.75v1.5H13zm-11 0h-.75v1.5H3v-1.5H2m9-3.32.54-.53.17-.17.53-.53 1.06 1.06-.53.53-.17.17-.53.53zm-7.77 7.78-.53.53 1.06 1.06.53-.53.17-.17.53-.53L3.93 11l-.53.53zM3.93 5l-.53-.53-.17-.17-.53-.53L3.76 2.7l.53.53.17.17.53.53zm7.78 7.78.53.53 1.06-1.06-.53-.53-.17-.17-.53-.53L11 12.07l.53.53z",
    "fillRule": "evenodd",
    "clipRule": "evenodd"
  },
  "system": {
    "d": "M2.5 5.25C2.5 3.45 3.96 2 5.75 2h4.5c1.8 0 3.25 1.46 3.25 3.25V14h-11V5.25M5.75 3.5C4.78 3.5 4 4.28 4 5.25v7.25h8V5.25c0-.97-.78-1.75-1.75-1.75zM5 5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V9H5zm3.5 6H11V10H8.5z",
    "fillRule": "evenodd",
    "clipRule": "evenodd"
  }
}

/** Values only FooterControls has. Everything else comes from the tokens. */
const local = {
  /** Compact 24px targets, matching the footer reference. */
  target: "24px",
  track: "72px",
  pill: "9999px",
  icon: "16px",
  /** 20px lines at the 14px size. */
  leading: "20px",
  ring: "3px",
  raised: 10,
  /** The tooltip: a small inverted label above its control. */
  tipLayer: 50,
  tipLeading: 1.5,
  origin: "var(--radix-tooltip-content-transform-origin)",
  nudge: "var(--wlkr-footer-controls-x), var(--wlkr-footer-controls-y)",
  shift: "8px",
  scale: ".95",
  motion: "150ms",
}

/** The tooltip eases in from 95% and 8px toward its control, and out to 95%. */
const enter = stylex.keyframes({ from: { opacity: 0, transform: `translate3d(${local.nudge}, 0) scale3d(${local.scale}, ${local.scale}, ${local.scale})` } })
const leave = stylex.keyframes({ to: { opacity: 0, transform: `scale3d(${local.scale}, ${local.scale}, ${local.scale})` } })

const styles = stylex.create({
  root: { display: "inline-flex", alignItems: "center", gap: space[2], color: color.contentSecondary },
  group: {
    display: "inline-flex",
    alignItems: "center",
    width: local.track,
    height: local.target,
    gap: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: local.pill,
    backgroundColor: "transparent",
    boxShadow: "none",
  },
  /** Shared by the three theme options and the agent link. */
  target: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: local.target,
    height: local.target,
    minWidth: local.target,
    minHeight: local.target,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: "50%",
    boxShadow: "none",
    backgroundColor: "transparent",
    color: "inherit",
    cursor: "pointer",
    textDecoration: "none",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  theme: {
    gap: space[2],
    flexShrink: 0,
    fontFamily: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    whiteSpace: "nowrap",
    zIndex: { default: null, ":focus": local.raised },
  },
  chosen: { backgroundColor: color.fillSecondary, color: color.contentPrimary },
  agent: { color: { default: "inherit", ":hover": color.contentPrimary } },
  icon: { display: "block", width: local.icon, height: local.icon },
  inert: { flexShrink: 0, pointerEvents: "none" },
  tip: {
    boxSizing: "border-box",
    zIndex: local.tipLayer,
    width: "fit-content",
    paddingBlock: space["1_5"],
    paddingInline: space[3],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    boxShadow: "none",
    backgroundColor: color.contentPrimary,
    color: color.surfacePage,
    fontSize: text.xs,
    lineHeight: local.tipLeading,
    textWrap: "balance",
    transformOrigin: local.origin,
    // Radix sets data-side after it flips the label for room, so the side is read from the attribute.
    "--wlkr-footer-controls-x": { default: "0px", ":is([data-side=left])": local.shift, ":is([data-side=right])": `calc(-1 * ${local.shift})` },
    "--wlkr-footer-controls-y": { default: "0px", ":is([data-side=top])": local.shift, ":is([data-side=bottom])": `calc(-1 * ${local.shift})` },
    animationName: { default: enter, ":is([data-state=closed])": leave, [media.reducedMotion]: "none" },
    animationDuration: local.motion,
    animationTimingFunction: "ease",
  },
})

function FooterIcon({ name, inert = false }: { name: DisplayTheme | "agent"; inert?: boolean }) {
  const icon = icons[name]
  return <svg {...stylex.props(styles.icon, inert && styles.inert)} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d={icon.d} fill="currentColor" fillRule={icon.fillRule} clipRule={icon.clipRule} /></svg>
}

/** The label each control shows on hover and keyboard focus. */
function Tip({ label, children }: { label: string; children: React.ReactElement }) {
  return <Tooltip.Root>
    <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content {...stylex.props(styles.tip)} sideOffset={8}>{label}</Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
}

const labels: Record<DisplayTheme, string> = { system: "System theme", light: "Light theme", dark: "Dark theme" }

/** Compact reference-matched display preferences and a real app-owned plain-text destination. */
export function FooterControls({ agentHref, className, storageKey = "wlkr-theme", xstyle }: FooterControlsProps) {
  const { mode, setMode } = useDisplayTheme(storageKey)
  const sx = stylex.props(styles.root, xstyle)
  return <div {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <Tooltip.Provider delayDuration={250}>
      <ToggleGroup.Root type="single" {...stylex.props(styles.group)} value={mode} onValueChange={value => { if (value) setMode(value as DisplayTheme) }} aria-label="Color theme">
        {(["system", "light", "dark"] as const).map(value => <Tip key={value} label={labels[value]}>
          <ToggleGroup.Item {...stylex.props(styles.target, styles.theme, mode === value && styles.chosen)} value={value} aria-label={labels[value]}><FooterIcon name={value} inert /></ToggleGroup.Item>
        </Tip>)}
      </ToggleGroup.Root>
      <Tip label="View as agent">
        <a {...stylex.props(styles.target, styles.agent)} href={agentHref} target="_blank" rel="noopener noreferrer" aria-label="View as agent"><FooterIcon name="agent" /></a>
      </Tip>
    </Tooltip.Provider>
  </div>
}

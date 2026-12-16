"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Check, Eye, EyeOff } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, space, text, weight } from "./tokens.stylex"

export type PasswordRule = {
  /** What the password needs, said as a short phrase: "8 characters or more". */
  label: string
  /** True once the value meets the rule. */
  test: (value: string) => boolean
}

export type PasswordInputProps = Omit<React.ComponentProps<"input">, "size" | "type" | "children" | "dangerouslySetInnerHTML" | "style"> & {
  size?: "xs" | "sm" | "default" | "lg"
  /** Rules shown under the field, each ticked off as the value meets it. Leave out for a sign-in field. */
  rules?: readonly PasswordRule[]
  /** Names the list of rules for screen readers. */
  rulesLabel?: string
  /** Accessible name of the show button. Its pressed state says whether the password shows. */
  revealLabel?: string
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Password input uses. Everything else comes from the tokens. */
const local = {
  ruleLeading: 1.5,
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: space[2],
    minWidth: 0,
    maxWidth: "100%",
    color: color.contentPrimary,
    fontFamily: "inherit",
  },

  /** The field draws like Input: no box, a wash under the pointer and on focus. Only the control's own focus
   *  counts (it carries the default marker), so focusing the show button does not wash the field. */
  row: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    minWidth: 0,
    borderRadius: radius.md,
    backgroundColor: { default: null, [stylex.when.descendant(":focus")]: color.fillHover },
    boxShadow: { default: null, [stylex.when.descendant(":focus")]: `0 0 0 ${space["1_5"]} ${color.fillHover}` },
    outlineWidth: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: control.border } },
    outlineStyle: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: "solid" } },
    outlineColor: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: "Highlight" } },
    transitionProperty: { default: "background-color, box-shadow", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  rowXs: { gap: control.gapXs, height: control.hXs },
  rowSm: { gap: control.gapSm, height: control.hSm },
  rowMd: { gap: control.gapMd, height: control.hMd },
  rowLg: { gap: control.gapLg, height: control.hLg },
  /** An enabled, valid field tints under the pointer, unless someone is typing in it. */
  hoverable: {
    backgroundColor: {
      default: null,
      [stylex.when.descendant(":focus")]: color.fillHover,
      [media.hover]: { default: null, ":hover": { default: color.fillSubtle, [stylex.when.descendant(":focus")]: color.fillHover } },
    },
    boxShadow: {
      default: null,
      [stylex.when.descendant(":focus")]: `0 0 0 ${space["1_5"]} ${color.fillHover}`,
      [media.hover]: { default: null, ":hover": { default: `0 0 0 ${space["1_5"]} ${color.fillSubtle}`, [stylex.when.descendant(":focus")]: `0 0 0 ${space["1_5"]} ${color.fillHover}` } },
    },
  },
  invalid: {
    backgroundColor: color.dangerSubtle,
    boxShadow: `0 0 0 ${space["1_5"]} ${color.dangerSubtle}`,
  },
  disabled: { opacity: faded.opacity },

  control: {
    flex: "1",
    minWidth: 0,
    width: "100%",
    height: "100%",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    backgroundColor: "transparent",
    outline: "none",
    color: "inherit",
    caretColor: color.focusRing,
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
    "::placeholder": { color: color.contentTertiary, opacity: 1 },
    // The field brings its own show button, so Edge's goes.
    // eslint-disable-next-line @stylexjs/valid-styles -- Edge's own reveal button: a pseudo-element the rule's list does not cover
    "::-ms-reveal": { display: "none" },
  },
  /** Phones zoom into a field set under the large text size and never zoom back out. */
  controlXs: { fontSize: { default: control.textXs, [media.coarse]: text.lg } },
  controlSm: { fontSize: { default: control.textSm, [media.coarse]: text.lg } },
  controlMd: { fontSize: { default: control.textMd, [media.coarse]: text.lg } },
  controlLg: { fontSize: { default: control.textLg, [media.coarse]: text.lg } },

  reveal: {
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: "transparent",
    color: color.contentSecondary,
    cursor: "pointer",
    transitionProperty: { default: "color, background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    // A finger needs more room than the icon: the hit area grows past the button's edges.
    "::before": {
      content: { default: null, [media.coarse]: "''" },
      position: { default: null, [media.coarse]: "absolute" },
      inset: { default: null, [media.coarse]: `calc(${space[2]} * -1)` },
    },
  },
  revealLive: {
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: { default: color.contentSecondary, [media.hover]: { default: color.contentSecondary, ":hover": color.contentPrimary } },
  },
  revealDisabled: { cursor: "default" },
  revealXs: { width: `calc(${control.iconXs} + ${control.gapXs} * 2)`, height: `calc(${control.iconXs} + ${control.gapXs} * 2)` },
  revealSm: { width: `calc(${control.iconSm} + ${control.gapSm} * 2)`, height: `calc(${control.iconSm} + ${control.gapSm} * 2)` },
  revealMd: { width: `calc(${control.iconMd} + ${control.gapMd} * 2)`, height: `calc(${control.iconMd} + ${control.gapMd} * 2)` },
  revealLg: { width: `calc(${control.iconLg} + ${control.gapLg} * 2)`, height: `calc(${control.iconLg} + ${control.gapLg} * 2)` },
  iconXs: { width: control.iconXs, height: control.iconXs },
  iconSm: { width: control.iconSm, height: control.iconSm },
  iconMd: { width: control.iconMd, height: control.iconMd },
  iconLg: { width: control.iconLg, height: control.iconLg },

  rules: {
    display: "grid",
    gap: space[1],
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  rule: {
    display: "flex",
    alignItems: "flex-start",
    gap: space[2],
    minWidth: 0,
    color: color.contentSecondary,
    fontSize: text.xs,
    lineHeight: local.ruleLeading,
    overflowWrap: "anywhere",
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  ruleMet: { color: color.contentPrimary },
  ruleMissed: { color: color.danger },
  /** The mark: a dot that becomes a tick. Both sit in one cell so the text never moves. */
  mark: {
    display: "grid",
    placeItems: "center",
    flex: "none",
    width: control.iconXs,
    height: "1lh",
  },
  markPart: {
    gridArea: "1 / 1",
    transitionProperty: { default: "opacity, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  dot: {
    width: space[1],
    height: space[1],
    borderRadius: radius.full,
    backgroundColor: "currentColor",
  },
  tick: {
    width: control.iconXs,
    height: control.iconXs,
    color: color.success,
  },
  hide: { opacity: 0 },
  /** Waits hidden and a touch small. Reduced motion has no transitions, so the size never shows moving. */
  tickWaiting: { opacity: 0, transform: `scale(${press.scale})` },
  /** Read by screen readers, takes no room. */
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const rowStyle = { xs: styles.rowXs, sm: styles.rowSm, default: styles.rowMd, lg: styles.rowLg } as const
const controlStyle = { xs: styles.controlXs, sm: styles.controlSm, default: styles.controlMd, lg: styles.controlLg } as const
const revealStyle = { xs: styles.revealXs, sm: styles.revealSm, default: styles.revealMd, lg: styles.revealLg } as const
const iconStyle = { xs: styles.iconXs, sm: styles.iconSm, default: styles.iconMd, lg: styles.iconLg } as const

/** A password field with a show button, and optional rules that tick off as the value meets them. */
export function PasswordInput({
  size = "default", rules, rulesLabel = "The password needs", revealLabel = "Show password",
  className, xstyle, value, defaultValue, onChange, disabled, readOnly, "aria-describedby": describedBy, ...props
}: PasswordInputProps) {
  const id = React.useId()
  const [shown, setShown] = React.useState(false)
  const [typed, setTyped] = React.useState(String(defaultValue ?? ""))
  const current = value === undefined ? typed : String(value)
  const rulesId = rules?.length ? `${id}-rules` : undefined
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"
  const sx = stylex.props(styles.root, xstyle)

  return <div data-size={size} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <span {...stylex.props(styles.row, rowStyle[size], !disabled && !invalid && styles.hoverable, invalid && styles.invalid, disabled && styles.disabled)}>
      <input
        {...props}
        type={shown ? "text" : "password"}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        readOnly={readOnly}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        aria-describedby={[describedBy, rulesId].filter(Boolean).join(" ") || undefined}
        {...stylex.props(stylex.defaultMarker(), styles.control, controlStyle[size])}
        onChange={event => { setTyped(event.currentTarget.value); onChange?.(event) }}
      />
      <button
        type="button"
        {...stylex.props(styles.reveal, revealStyle[size], disabled ? styles.revealDisabled : styles.revealLive)}
        aria-label={revealLabel}
        aria-pressed={shown}
        disabled={disabled}
        onClick={() => setShown(open => !open)}
      >
        {shown ? <EyeOff aria-hidden="true" {...stylex.props(iconStyle[size])} /> : <Eye aria-hidden="true" {...stylex.props(iconStyle[size])} />}
      </button>
    </span>
    {rulesId && <ul id={rulesId} {...stylex.props(styles.rules)} aria-label={rulesLabel}>
      {rules!.map(rule => {
        const met = rule.test(current)
        return <li key={rule.label} {...stylex.props(styles.rule, met && styles.ruleMet, invalid && !met && styles.ruleMissed)}>
          <span {...stylex.props(styles.mark)} aria-hidden="true">
            <span {...stylex.props(styles.markPart, styles.dot, met && styles.hide)} />
            <Check {...stylex.props(styles.markPart, styles.tick, !met && styles.tickWaiting)} />
          </span>
          <span>{rule.label}<span {...stylex.props(styles.sr)}>{met ? ", done" : ", not yet"}</span></span>
        </li>
      })}
    </ul>}
  </div>
}

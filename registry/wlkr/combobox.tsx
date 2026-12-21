"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Check, Search, X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { groupChoices, matchChoices } from "./match-choices"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, shadow, space, weight, z } from "./tokens.stylex"

export type ComboboxOption = { value: string; label: string; keywords?: readonly string[]; group?: string; disabled?: boolean }
export type ComboboxSize = "xs" | "sm" | "default" | "lg"
export type ComboboxProps = Omit<React.ComponentProps<"input">, "size" | "value" | "defaultValue" | "children" | "dangerouslySetInnerHTML" | "style"> & {
  options: readonly ComboboxOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  size?: ComboboxSize
  emptyMessage?: string
  clearLabel?: string
  /** Where the combobox sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Sizes only Combobox has. Everything else comes from the tokens. */
const local = {
  width: "208px",
  listHeight: "288px",
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    width: local.width,
    maxWidth: "100%",
  },

  field: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    width: "100%",
    borderRadius: radius.md,
    color: color.contentPrimary,
    backgroundColor: { default: null, [stylex.when.descendant(":focus")]: color.fillHover },
    boxShadow: { default: null, [stylex.when.descendant(":focus")]: `0 0 0 ${space["1_5"]} ${color.fillHover}` },
    outlineWidth: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: control.border } },
    outlineStyle: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: "solid" } },
    outlineColor: { default: null, [media.forcedColors]: { default: null, [stylex.when.descendant(":focus")]: "Highlight" } },
    transitionProperty: { default: "background-color, box-shadow", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  fieldLive: {
    backgroundColor: {
      default: null,
      [stylex.when.descendant(":focus")]: color.fillHover,
      [media.hover]: { default: null, ":hover": color.fillSubtle },
    },
    boxShadow: {
      default: null,
      [stylex.when.descendant(":focus")]: `0 0 0 ${space["1_5"]} ${color.fillHover}`,
      [media.hover]: { default: null, ":hover": `0 0 0 ${space["1_5"]} ${color.fillSubtle}` },
    },
  },
  fieldInvalid: {
    backgroundColor: color.dangerSubtle,
    boxShadow: `0 0 0 ${space["1_5"]} ${color.dangerSubtle}`,
  },
  fieldDisabled: { opacity: faded.opacity },
  fieldXs: { height: control.hXs, gap: control.gapXs },
  fieldSm: { height: control.hSm, gap: control.gapSm },
  fieldMd: { height: control.hMd, gap: control.gapMd },
  fieldLg: { height: control.hLg, gap: control.gapLg },

  searchIcon: { flex: "none", color: color.contentSecondary },
  iconXs: { width: control.iconXs, height: control.iconXs },
  iconSm: { width: control.iconSm, height: control.iconSm },
  iconMd: { width: control.iconMd, height: control.iconMd },
  iconLg: { width: control.iconLg, height: control.iconLg },

  input: {
    flex: "1",
    minWidth: 0,
    width: "100%",
    height: "100%",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    backgroundColor: "transparent",
    outlineWidth: "medium",
    outlineStyle: "none",
    outlineColor: "currentColor",
    color: "inherit",
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
    "::placeholder": { color: color.contentTertiary, opacity: 1 },
    "::-webkit-search-cancel-button": { appearance: "none" },
  },
  textXs: { fontSize: control.fieldTextXs },
  textSm: { fontSize: control.fieldTextSm },
  textMd: { fontSize: control.fieldTextMd },
  textLg: { fontSize: control.fieldTextLg },

  clear: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: { default: color.contentSecondary, [media.hover]: { default: color.contentSecondary, ":hover": color.contentPrimary } },
    cursor: "pointer",
    transitionProperty: { default: "color, background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    "::before": {
      content: { default: null, [media.coarse]: "''" },
      position: { default: null, [media.coarse]: "absolute" },
      insetBlock: { default: null, [media.coarse]: `max(-1 * (${space[2]}), (100% - ${control.hit}) / 2)` },
      insetInline: { default: null, [media.coarse]: `calc(${control.border} - ${space[1]})` },
    },
  },
  clearHidden: { visibility: "hidden" },
  clearXs: { width: `calc(${control.iconXs} + ${control.gapXs})`, height: `calc(${control.iconXs} + ${control.gapXs})` },
  clearSm: { width: `calc(${control.iconSm} + ${control.gapSm})`, height: `calc(${control.iconSm} + ${control.gapSm})` },
  clearMd: { width: `calc(${control.iconMd} + ${control.gapMd})`, height: `calc(${control.iconMd} + ${control.gapMd})` },
  clearLg: { width: `calc(${control.iconLg} + ${control.gapLg})`, height: `calc(${control.iconLg} + ${control.gapLg})` },

  list: {
    boxSizing: "border-box",
    position: "absolute",
    insetInline: 0,
    top: `calc(100% + ${space["1_5"]})`,
    zIndex: z.overlay,
    maxHeight: local.listHeight,
    overflow: "auto",
    margin: 0,
    padding: space[1],
    listStyleType: "none",
    backgroundColor: color.surfaceOverlay,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    boxShadow: shadow.overlay,
    opacity: 0,
    visibility: "hidden",
    pointerEvents: "none",
    transform: { default: `translateY(calc(-1 * ${space["0_5"]}))`, [media.reducedMotion]: "none" },
    transitionProperty: { default: "opacity, transform, visibility", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  listOpen: { opacity: 1, visibility: "visible", transform: "none", pointerEvents: "auto" },

  /** An option row, and the empty message that takes its place. */
  row: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    paddingBlock: space["0_5"],
    borderRadius: radius.md,
    color: color.contentSecondary,
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1.25,
    overflowWrap: "anywhere",
  },
  rowXs: { gap: control.gapXs, minHeight: control.hXs, paddingInline: control.pxXs, fontSize: control.textXs },
  rowSm: { gap: control.gapSm, minHeight: control.hSm, paddingInline: control.pxSm, fontSize: control.textSm },
  rowMd: { gap: control.gapMd, minHeight: control.hMd, paddingInline: control.pxMd, fontSize: control.textMd },
  rowLg: { gap: control.gapLg, minHeight: control.hLg, paddingInline: control.pxLg, fontSize: control.textLg },
  option: {
    cursor: "pointer",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  optionLive: {
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  /** The pointer highlights a row only while the keyboard has not picked one. */
  optionHover: {
    backgroundColor: { default: null, [media.hover]: { default: null, ":hover": color.fillHover } },
  },
  selected: { color: color.contentPrimary },
  active: { backgroundColor: color.fillHover },
  optionDisabled: { opacity: faded.opacity, cursor: "default" },
  check: { flex: "none", marginInlineStart: "auto" },
})

const sizeStyle = {
  xs: { field: styles.fieldXs, icon: styles.iconXs, text: styles.textXs, clear: styles.clearXs, row: styles.rowXs },
  sm: { field: styles.fieldSm, icon: styles.iconSm, text: styles.textSm, clear: styles.clearSm, row: styles.rowSm },
  default: { field: styles.fieldMd, icon: styles.iconMd, text: styles.textMd, clear: styles.clearMd, row: styles.rowMd },
  lg: { field: styles.fieldLg, icon: styles.iconLg, text: styles.textLg, clear: styles.clearLg, row: styles.rowLg },
} as const

const invalidValues = new Set<unknown>([true, "true", "grammar", "spelling"])

export function Combobox({
  options, value, defaultValue = "", onValueChange, size = "default", emptyMessage = "No results",
  clearLabel = "Clear selection", className, xstyle, disabled, readOnly, onKeyDown, onChange, onFocus, ref, ...props
}: ComboboxProps) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const [query, setQuery] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState<string | null>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const current = value ?? inner
  const text = query ?? options.find(option => option.value === current)?.label ?? ""
  const groups = React.useMemo(() => groupChoices(options), [options])
  const filtered = React.useMemo(
    () => query?.trim() ? matchChoices(groups, query).flatMap(group => group.items) : options,
    [groups, options, query],
  )
  const enabled = filtered.filter(option => !option.disabled)
  const activeValue = enabled.some(option => option.value === active) ? active : null
  const expanded = open && !disabled && !readOnly
  const activeIndex = filtered.findIndex(option => option.value === activeValue)
  const invalid = invalidValues.has(props["aria-invalid"])
  const sized = sizeStyle[size]

  React.useEffect(() => {
    if (expanded && activeIndex >= 0) list.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" })
  }, [expanded, activeIndex])

  // Dialog, Sheet and Popover take Escape at the document before the input hears it, so an open list claims it first.
  const claimed = React.useRef<KeyboardEvent | null>(null)
  React.useEffect(() => {
    if (!expanded) return
    function claimEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.target !== input.current || event.isComposing || event.defaultPrevented) return
      event.preventDefault()
      claimed.current = event
    }
    window.addEventListener("keydown", claimEscape, true)
    return () => window.removeEventListener("keydown", claimEscape, true)
  }, [expanded])

  function close() {
    setQuery(null)
    setOpen(false)
    setActive(null)
  }

  function commit(next: string) {
    if (value === undefined) setInner(next)
    if (next !== current) onValueChange?.(next)
    close()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event)
    const prevented = event.defaultPrevented && event.nativeEvent !== claimed.current
    if (prevented || event.nativeEvent.isComposing || disabled || readOnly) return

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      setOpen(true)
      const direction = event.key === "ArrowDown" ? 1 : -1
      const index = expanded ? enabled.findIndex(option => option.value === activeValue) : -1
      const startingIndex = direction === 1 ? 0 : enabled.length - 1
      const next = index < 0 ? startingIndex : (index + direction + enabled.length) % enabled.length
      setActive(enabled[next]?.value ?? null)
    } else if (expanded && (event.key === "Home" || event.key === "End")) {
      event.preventDefault()
      setActive((event.key === "Home" ? enabled[0] : enabled.at(-1))?.value ?? null)
    } else if (event.key === "Enter" && expanded && activeValue !== null) {
      event.preventDefault()
      commit(activeValue)
    } else if (event.key === "Escape" && expanded) {
      event.preventDefault()
      event.stopPropagation()
      close()
    } else if (event.key === "Tab") {
      close()
    }
  }

  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={size} data-open={expanded} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close()
    }}>
      <span {...stylex.props(styles.field, sized.field, !disabled && !invalid && styles.fieldLive, invalid && styles.fieldInvalid, disabled && styles.fieldDisabled)}>
        <Search aria-hidden="true" {...stylex.props(styles.searchIcon, sized.icon)} />
        <input
          {...props}
          ref={node => {
            input.current = node
            if (typeof ref === "function") return ref(node)
            if (ref) ref.current = node
          }}
          disabled={disabled}
          readOnly={readOnly}
          {...stylex.props(styles.input, sized.text, stylex.defaultMarker())}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={`${id}-list`}
          aria-activedescendant={expanded && activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
          autoComplete="off"
          value={text}
          onChange={event => {
            onChange?.(event)
            setQuery(event.target.value)
            setOpen(true)
            setActive(null)
          }}
          onFocus={event => {
            onFocus?.(event)
            if (!event.defaultPrevented && !readOnly) setOpen(true)
          }}
          onKeyDown={handleKeyDown}
        />
        {text && !readOnly && <button
          type="button"
          {...stylex.props(styles.clear, sized.clear, disabled && styles.clearHidden)}
          aria-label={clearLabel}
          disabled={disabled}
          onPointerDown={event => event.preventDefault()}
          onClick={() => {
            input.current?.focus()
            commit("")
          }}
        ><X aria-hidden="true" {...stylex.props(sized.icon)} /></button>}
      </span>
      <ul
        ref={list}
        id={`${id}-list`}
        role="listbox"
        aria-label={props["aria-label"] ? `${props["aria-label"]} options` : "Options"}
        {...stylex.props(styles.list, expanded && styles.listOpen)}
        inert={!expanded}
      >
        {filtered.map((option, index) => <li
          key={option.value}
          id={`${id}-${index}`}
          role="option"
          aria-selected={current === option.value}
          aria-disabled={option.disabled || undefined}
          {...stylex.props(
            styles.row,
            sized.row,
            styles.option,
            current === option.value && styles.selected,
            option.disabled ? styles.optionDisabled : styles.optionLive,
            !option.disabled && activeValue === null && styles.optionHover,
            activeValue === option.value && styles.active,
          )}
          onPointerDown={event => event.preventDefault()}
          onClick={() => {
            if (!option.disabled) commit(option.value)
          }}
        >
          <span>{option.label}</span>
          {current === option.value && <Check aria-hidden="true" {...stylex.props(styles.check, sized.icon)} />}
        </li>)}
        {!filtered.length && <li role="presentation" {...stylex.props(styles.row, sized.row)}><span role="status">{emptyMessage}</span></li>}
      </ul>
    </div>
  )
}

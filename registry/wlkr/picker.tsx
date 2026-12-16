"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Check } from "lucide-react"
import { DropdownMenu } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, shadow, space, text, weight, z } from "./tokens.stylex"

export type PickerOption = {
  value: string
  label: string
  /** A short note after the label, such as a size or a default. */
  hint?: React.ReactNode
  disabled?: boolean
}
export type PickerGroup = { label: string; options: readonly PickerOption[] }
export type PickerSide = "top" | "right" | "bottom" | "left"

export type PickerProps = Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "onChange" | "children" | "style"> & {
  /** The visible name of the setting, shown above its value. */
  label: string
  /** Flat options, or named groups of them. A group may sit beside loose options. */
  options: readonly (PickerOption | PickerGroup)[]
  value: string
  onValueChange: (value: string) => void
  /** Called with an option's value while the pointer rests on it or the arrow keys reach it, and with null when the list closes. Use it to preview a choice before it is made. */
  onPreview?: (value: string | null) => void
  /** Shown in the field in place of the chosen option's label. */
  display?: React.ReactNode
  /** An icon or a glyph at the end of the field, such as "Aa" in the chosen font. */
  adornment?: React.ReactNode
  /** Where the list opens. */
  side?: PickerSide
  align?: "start" | "center" | "end"
  sideOffset?: number
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Sizes and effects only Picker has. Radix measures the room on screen and the origin at run time. */
const local = {
  width: "208px",
  scale: ".97",
  labelLeading: 1.4,
  valueLeading: 1.45,
  optionLeading: 1.25,
  room: "var(--radix-dropdown-menu-content-available-height)",
  origin: "var(--radix-dropdown-menu-content-transform-origin)",
  nudge: "var(--wlkr-picker-x), var(--wlkr-picker-y)",
}

/** The list grows out of the field and closes quicker than it opens. Reduced motion keeps the fade and drops the movement. */
const enter = stylex.keyframes({ from: { opacity: 0, transform: `translate(${local.nudge}) scale(${local.scale})` } })
const leave = stylex.keyframes({ to: { opacity: 0, transform: `translate(${local.nudge}) scale(${local.scale})` } })
const fadeIn = stylex.keyframes({ from: { opacity: 0 } })
const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  /** The field is its words: no outline and no box, a wash under the pointer and a stronger one while open. */
  field: {
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    boxSizing: "border-box",
    position: "relative",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    alignItems: "center",
    columnGap: space[2],
    width: "100%",
    minHeight: control.hLg,
    margin: 0,
    paddingBlock: space["1_5"],
    paddingInline: space[2],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: "transparent",
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
    cursor: "pointer",
    // Reduced motion keeps the wash and drops the press.
    transitionProperty: { default: "background-color, transform", [media.reducedMotion]: "background-color" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  fieldLive: {
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillSubtle } },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  fieldOpen: { backgroundColor: color.fillHover },
  fieldDisabled: { opacity: faded.opacity, cursor: "default" },
  text: { display: "grid", minWidth: 0 },
  label: {
    color: color.contentSecondary,
    fontSize: text.xs,
    fontWeight: weight.regular,
    lineHeight: local.labelLeading,
  },
  value: {
    overflow: "hidden",
    color: color.contentPrimary,
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.valueLeading,
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  },
  adornment: {
    "--wlkr-icon-size": control.iconMd,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: control.iconMd,
    color: color.contentSecondary,
    fontSize: text.md,
    lineHeight: 1,
  },

  list: {
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    zIndex: z.overlay,
    width: `min(${local.width}, 100vw - ${space[6]})`,
    maxHeight: local.room,
    overflow: "auto",
    overscrollBehavior: "contain",
    padding: space[1],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    boxShadow: shadow.overlay,
    fontFamily: "inherit",
    outlineWidth: { default: null, ":focus-visible": "medium" },
    outlineStyle: { default: null, ":focus-visible": "none" },
    outlineColor: { default: null, ":focus-visible": "currentColor" },
    transformOrigin: local.origin,
    // Radix sets data-side after it flips the list for room, and data-state as it opens and closes, so both are read from the attributes.
    "--wlkr-picker-x": { default: "0px", ":is([data-side=right])": `calc(-1 * ${space["0_5"]})`, ":is([data-side=left])": space["0_5"] },
    "--wlkr-picker-y": { default: "0px", ":is([data-side=bottom])": `calc(-1 * ${space["0_5"]})`, ":is([data-side=top])": space["0_5"] },
    animationName: {
      default: null,
      ":is([data-state=open])": enter,
      ":is([data-state=closed])": leave,
      [media.reducedMotion]: { default: null, ":is([data-state=open])": fadeIn, ":is([data-state=closed])": fadeOut },
    },
    animationDuration: { default: null, ":is([data-state=open])": duration.base, ":is([data-state=closed])": duration.fast },
    animationTimingFunction: { default: null, ":is([data-state=open])": ease.out, ":is([data-state=closed])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  /** A group keeps a pause from whatever sits before it. */
  spaced: { marginTop: space[2] },
  groupLabel: {
    paddingBlock: space["1_5"],
    paddingInline: control.pxMd,
    color: color.contentTertiary,
    fontSize: text.xs,
    fontWeight: weight.regular,
    lineHeight: local.labelLeading,
  },
  option: {
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still reads the prefixed name
    WebkitUserSelect: "none",
    userSelect: "none",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: control.gapMd,
    minHeight: control.hMd,
    paddingBlock: space["0_5"],
    paddingInline: control.pxMd,
    borderRadius: radius.md,
    // The active row wakes the same way in every floating list: a wash, and its words go to full ink.
    backgroundColor: { default: null, ":is([data-highlighted])": color.fillHover },
    color: { default: color.contentSecondary, ":is([data-highlighted])": color.contentPrimary },
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: local.optionLeading,
    overflowWrap: "anywhere",
    cursor: "pointer",
    outline: "none",
  },
  optionChecked: { color: color.contentPrimary },
  optionDisabled: { opacity: faded.opacity, cursor: "default" },
  optionLabel: { flex: "1", minWidth: 0 },
  hint: { color: color.contentTertiary, fontSize: text.xs, fontWeight: weight.regular },
  check: { display: "inline-flex", flex: "none", width: control.iconMd },
  checkIcon: { width: control.iconMd, height: control.iconMd },
})

const isGroup = (item: PickerOption | PickerGroup): item is PickerGroup => "options" in item

/** Lists render in a portal, so remember a forced light or dark panel they were opened from. */
function useOriginTheme() {
  const [theme, setTheme] = React.useState<string>()
  const ref = React.useCallback((node: Element | null) => {
    const scope = node?.closest(".wlkr-light, .wlkr-dark")
    setTheme(scope ? scope.classList.contains("wlkr-light") ? "wlkr-light" : "wlkr-dark" : undefined)
  }, [])
  return { theme, ref }
}

/** A labelled field that shows its current value and opens a list of choices. Resting on a choice can preview it before it is picked. */
export function Picker({
  label, options, value, onValueChange, onPreview, display, adornment, side = "bottom", align = "start", sideOffset = 6,
  className, xstyle, disabled, ref, ...props
}: PickerProps) {
  const { theme, ref: originRef } = useOriginTheme()
  const [open, setOpen] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const previewing = React.useRef(false)
  const list = React.useRef<HTMLDivElement>(null)
  const flat = React.useMemo(() => options.flatMap(item => isGroup(item) ? item.options : [item]), [options])
  const current = flat.find(option => option.value === value)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  function preview(next: string | null) {
    if (!onPreview) return
    clearTimeout(timer.current)
    if (next === null || next === value) {
      if (previewing.current) onPreview(null)
      previewing.current = false
      return
    }
    // Wait for the pointer to settle, so sweeping across the list does not flash every choice.
    timer.current = setTimeout(() => { previewing.current = true; onPreview(next) }, 60)
  }

  const row = (option: PickerOption, spaced = false) => <DropdownMenu.RadioItem
    key={option.value}
    value={option.value}
    disabled={option.disabled}
    {...stylex.props(styles.option, option.value === value && styles.optionChecked, option.disabled && styles.optionDisabled, spaced && styles.spaced)}
    onFocus={() => preview(option.value)}
  >
    <span {...stylex.props(styles.optionLabel)}>{option.label}</span>
    {option.hint && <span {...stylex.props(styles.hint)}>{option.hint}</span>}
    <span {...stylex.props(styles.check)} aria-hidden="true"><DropdownMenu.ItemIndicator><Check {...stylex.props(styles.checkIcon)} /></DropdownMenu.ItemIndicator></span>
  </DropdownMenu.RadioItem>

  const sx = stylex.props(styles.field, disabled ? styles.fieldDisabled : styles.fieldLive, open && styles.fieldOpen, xstyle)
  const panel = stylex.props(styles.list)

  return <DropdownMenu.Root modal={false} open={open} onOpenChange={next => {
    setOpen(next)
    if (!next) return preview(null)
    // Open on the current choice, so the arrow keys start from it.
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>("[role=menuitemradio][data-state=checked]")?.focus({ preventScroll: false }))
  }}>
    <DropdownMenu.Trigger asChild disabled={disabled}>
      <button
        type="button"
        {...props}
        ref={node => {
          originRef(node)
          if (typeof ref === "function") return ref(node)
          if (ref) ref.current = node
        }}
        {...sx}
        className={className ? `${sx.className ?? ""} ${className}` : sx.className}
        disabled={disabled}
      >
        <span {...stylex.props(styles.text)}>
          <span {...stylex.props(styles.label)}>{label}</span>
          <span {...stylex.props(styles.value)}>{display ?? current?.label ?? value}</span>
        </span>
        {adornment && <span {...stylex.props(styles.adornment)} data-wlkr-icons="" aria-hidden="true">{adornment}</span>}
      </button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        ref={list}
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
        aria-label={label}
        {...panel}
        className={[panel.className, theme].filter(Boolean).join(" ")}
        onPointerLeave={() => preview(null)}
      >
        <DropdownMenu.RadioGroup value={value} onValueChange={next => {
          clearTimeout(timer.current)
          if (previewing.current) onPreview?.(null)
          previewing.current = false
          onValueChange(next)
        }}>
          {options.map((item, index) => {
            // A group keeps a pause from the option or group before it, and so does an option that follows a group.
            const spaced = index > 0 && (isGroup(item) || isGroup(options[index - 1]))
            return isGroup(item)
              ? <DropdownMenu.Group key={item.label} {...stylex.props(spaced && styles.spaced)}>
                  <DropdownMenu.Label {...stylex.props(styles.groupLabel)}>{item.label}</DropdownMenu.Label>
                  {item.options.map(option => row(option))}
                </DropdownMenu.Group>
              : row(item, spaced)
          })}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>
}

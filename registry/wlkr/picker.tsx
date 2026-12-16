"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { DropdownMenu } from "radix-ui"
import { cn } from "@/lib/utils"

export type PickerOption = {
  value: string
  label: string
  /** A short note after the label, such as a size or a default. */
  hint?: React.ReactNode
  disabled?: boolean
}
export type PickerGroup = { label: string; options: readonly PickerOption[] }
export type PickerSide = "top" | "right" | "bottom" | "left"

export type PickerProps = Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "onChange" | "children"> & {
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
}

const styles = `
.wlkr-picker {
  -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  box-sizing: border-box; position: relative;
  display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: var(--wlkr-space-2);
  inline-size: 100%; min-block-size: var(--wlkr-control-h-lg);
  margin: 0; padding: var(--wlkr-space-1_5) var(--wlkr-space-2);
  border: 0; border-radius: var(--wlkr-radius-md);
  background: transparent; color: var(--wlkr-content-primary);
  font-family: inherit; text-align: start; cursor: pointer;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-picker:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-picker[data-state=open] { background: var(--wlkr-fill-hover); }
.wlkr-picker:active:not(:disabled) { transform: scale(var(--wlkr-press-scale)); }
.wlkr-picker:disabled { opacity: var(--wlkr-disabled-opacity); cursor: default; }
.wlkr-picker-text { display: grid; min-inline-size: 0; }
.wlkr-picker-label { color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-regular); line-height: 1.4; }
.wlkr-picker-value { overflow: hidden; color: var(--wlkr-content-primary); font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.45; white-space: nowrap; text-overflow: ellipsis; }
.wlkr-picker-adornment { display: inline-flex; align-items: center; justify-content: center; min-inline-size: var(--wlkr-control-icon-md); color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-md); line-height: 1; }
.wlkr-picker-adornment svg { inline-size: var(--wlkr-control-icon-md); block-size: var(--wlkr-control-icon-md); }

.wlkr-picker-list {
  --wlkr-picker-width: 208px;
  --wlkr-picker-x: 0px;
  --wlkr-picker-y: 0px;
  --wlkr-picker-scale: .97;
  box-sizing: border-box; z-index: var(--wlkr-z-overlay);
  inline-size: min(var(--wlkr-picker-width), 100vw - var(--wlkr-space-6));
  max-block-size: var(--wlkr-picker-room);
  overflow: auto; overscroll-behavior: contain; -webkit-tap-highlight-color: transparent;
  padding: var(--wlkr-space-1);
  border: 0; border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-family: inherit;
  transform-origin: var(--wlkr-picker-origin);
}
.wlkr-picker-list:focus-visible { outline: none; }
.wlkr-picker-list[data-side=bottom] { --wlkr-picker-y: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-picker-list[data-side=top] { --wlkr-picker-y: var(--wlkr-space-0_5); }
.wlkr-picker-list[data-side=right] { --wlkr-picker-x: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-picker-list[data-side=left] { --wlkr-picker-x: var(--wlkr-space-0_5); }
.wlkr-picker-list[data-state=open] { animation: wlkr-picker-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-picker-list[data-state=closed] { animation: wlkr-picker-out var(--wlkr-duration-fast) var(--wlkr-ease-out) forwards; }
@keyframes wlkr-picker-in { from { opacity: 0; transform: translate(var(--wlkr-picker-x), var(--wlkr-picker-y)) scale(var(--wlkr-picker-scale)); } }
@keyframes wlkr-picker-out { to { opacity: 0; transform: translate(var(--wlkr-picker-x), var(--wlkr-picker-y)) scale(var(--wlkr-picker-scale)); } }

.wlkr-picker-group + .wlkr-picker-group, .wlkr-picker-option + .wlkr-picker-group, .wlkr-picker-group + .wlkr-picker-option { margin-block-start: var(--wlkr-space-2); }
.wlkr-picker-group-label { padding: var(--wlkr-space-1) var(--wlkr-control-px-md); color: var(--wlkr-content-tertiary); font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-regular); line-height: 1.4; }
.wlkr-picker-option {
  -webkit-user-select: none; user-select: none;
  box-sizing: border-box; display: flex; align-items: center; gap: var(--wlkr-control-gap-md);
  min-block-size: var(--wlkr-control-h-md); padding: var(--wlkr-space-0_5) var(--wlkr-control-px-md);
  border-radius: var(--wlkr-radius-md);
  color: var(--wlkr-content-secondary); font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  overflow-wrap: anywhere; cursor: pointer; outline: none;
}
.wlkr-picker-option[data-state=checked] { color: var(--wlkr-content-primary); }
.wlkr-picker-option[data-highlighted] { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
.wlkr-picker-option[data-disabled] { opacity: var(--wlkr-disabled-opacity); cursor: default; }
.wlkr-picker-option-label { flex: 1; min-inline-size: 0; }
.wlkr-picker-option-hint { color: var(--wlkr-content-tertiary); font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-regular); }
.wlkr-picker-check { display: inline-flex; flex: none; inline-size: var(--wlkr-control-icon-md); }
.wlkr-picker-check svg { inline-size: var(--wlkr-control-icon-md); block-size: var(--wlkr-control-icon-md); }

@media (hover: hover) and (pointer: fine) {
  .wlkr-picker:not(:disabled):hover { background: var(--wlkr-fill-subtle); }
  .wlkr-picker[data-state=open]:hover { background: var(--wlkr-fill-hover); }
}
/* Reduced motion keeps the fade and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .wlkr-picker { transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out); }
  .wlkr-picker:active:not(:disabled) { transform: none; }
  .wlkr-picker-list[data-side] { --wlkr-picker-x: 0px; --wlkr-picker-y: 0px; --wlkr-picker-scale: 1; }
}
`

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
  className, disabled, ref, ...props
}: PickerProps) {
  const { theme, ref: originRef } = useOriginTheme()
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

  const row = (option: PickerOption) => <DropdownMenu.RadioItem
    key={option.value}
    value={option.value}
    disabled={option.disabled}
    className="wlkr-picker-option"
    onFocus={() => preview(option.value)}
  >
    <span className="wlkr-picker-option-label">{option.label}</span>
    {option.hint && <span className="wlkr-picker-option-hint">{option.hint}</span>}
    <span className="wlkr-picker-check" aria-hidden="true"><DropdownMenu.ItemIndicator><Check /></DropdownMenu.ItemIndicator></span>
  </DropdownMenu.RadioItem>

  return <>
    <style href="wlkr-picker" precedence="default">{styles}</style>
    <DropdownMenu.Root modal={false} onOpenChange={open => {
      if (!open) return preview(null)
      // Open on the current choice, so the arrow keys start from it.
      requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(".wlkr-picker-option[data-state=checked]")?.focus({ preventScroll: false }))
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
          className={cn("wlkr-picker", className)}
          disabled={disabled}
        >
          <span className="wlkr-picker-text">
            <span className="wlkr-picker-label">{label}</span>
            <span className="wlkr-picker-value">{display ?? current?.label ?? value}</span>
          </span>
          {adornment && <span className="wlkr-picker-adornment" aria-hidden="true">{adornment}</span>}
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
          className={cn("wlkr-picker-list", theme)}
          onPointerLeave={() => preview(null)}
          // The room left on screen is measured at run time, so it arrives here and not from a token.
          style={{ "--wlkr-picker-room": "var(--radix-dropdown-menu-content-available-height)", "--wlkr-picker-origin": "var(--radix-dropdown-menu-content-transform-origin)" } as React.CSSProperties}
        >
          <DropdownMenu.RadioGroup value={value} onValueChange={next => {
            clearTimeout(timer.current)
            if (previewing.current) onPreview?.(null)
            previewing.current = false
            onValueChange(next)
          }}>
            {options.map(item => isGroup(item)
              ? <DropdownMenu.Group key={item.label} className="wlkr-picker-group">
                  <DropdownMenu.Label className="wlkr-picker-group-label">{item.label}</DropdownMenu.Label>
                  {item.options.map(row)}
                </DropdownMenu.Group>
              : row(item))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </>
}

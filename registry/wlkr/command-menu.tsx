"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { Shortcut } from "@/registry/wlkr/shortcut"
import { cn } from "@/lib/utils"

export type CommandMenuItem = {
  id: string
  label: string
  group?: string
  shortcut?: string
  keywords?: string[]
  onSelect?: () => void
}

export type CommandMenuSize = "xs" | "sm" | "default" | "lg"

export type CommandMenuProps = {
  items: CommandMenuItem[]
  /** A modal palette, or a search field that opens its results underneath. */
  variant?: "dialog" | "inline"
  /** Height of the field and rows on the shared control scale. */
  size?: CommandMenuSize
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  /** Letter that opens the menu with Cmd/Ctrl. False turns the shortcut off. */
  hotkey?: string | false
  /** Accessible name for the dialog or field, and the list. */
  label?: string
  className?: string
}

const styles = `
.wlkr-command-menu {
  --wlkr-command-menu-h: var(--wlkr-control-h-md);
  --wlkr-command-menu-px: var(--wlkr-control-px-md);
  --wlkr-command-menu-text: var(--wlkr-control-text-md);
  --wlkr-command-menu-icon: var(--wlkr-control-icon-md);
  --wlkr-command-menu-gap: var(--wlkr-control-gap-md);
  --wlkr-command-menu-inset: var(--wlkr-space-1_5);
  --wlkr-command-menu-width: 560px;
  --wlkr-command-menu-height: 440px;
  --wlkr-command-menu-top: 12dvh;
  --wlkr-command-menu-field-width: 280px;
  --wlkr-command-menu-results-height: min(320px, 60dvh);
  --wlkr-command-menu-enter-scale: .98;
  box-sizing: border-box; color: var(--wlkr-content-primary); font-family: inherit; text-align: start;
}
.wlkr-command-menu[data-size=xs] {
  --wlkr-command-menu-h: var(--wlkr-control-h-xs);
  --wlkr-command-menu-px: var(--wlkr-control-px-xs);
  --wlkr-command-menu-text: var(--wlkr-control-text-xs);
  --wlkr-command-menu-icon: var(--wlkr-control-icon-xs);
  --wlkr-command-menu-gap: var(--wlkr-control-gap-xs);
  --wlkr-command-menu-inset: var(--wlkr-space-1);
}
.wlkr-command-menu[data-size=sm] {
  --wlkr-command-menu-h: var(--wlkr-control-h-sm);
  --wlkr-command-menu-px: var(--wlkr-control-px-sm);
  --wlkr-command-menu-text: var(--wlkr-control-text-sm);
  --wlkr-command-menu-icon: var(--wlkr-control-icon-sm);
  --wlkr-command-menu-gap: var(--wlkr-control-gap-sm);
}
.wlkr-command-menu[data-size=lg] {
  --wlkr-command-menu-h: var(--wlkr-control-h-lg);
  --wlkr-command-menu-px: var(--wlkr-control-px-lg);
  --wlkr-command-menu-text: var(--wlkr-control-text-lg);
  --wlkr-command-menu-icon: var(--wlkr-control-icon-lg);
  --wlkr-command-menu-gap: var(--wlkr-control-gap-lg);
  --wlkr-command-menu-inset: var(--wlkr-space-2);
}

dialog.wlkr-command-menu {
  width: min(var(--wlkr-command-menu-width), 100vw - var(--wlkr-space-8));
  max-width: none; max-height: min(var(--wlkr-command-menu-height), 100dvh - var(--wlkr-command-menu-top) - var(--wlkr-space-4));
  margin: var(--wlkr-command-menu-top) auto auto; padding: 0; overflow: hidden;
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); box-shadow: var(--wlkr-shadow-overlay);
}
dialog.wlkr-command-menu[open] { display: flex; flex-direction: column; animation: wlkr-command-menu-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
dialog.wlkr-command-menu::backdrop { background: var(--wlkr-surface-scrim); }
.wlkr-command-menu-header {
  display: flex; flex: none; align-items: center; gap: var(--wlkr-command-menu-gap);
  height: calc(var(--wlkr-command-menu-h) + var(--wlkr-space-3)); padding: 0 calc(var(--wlkr-command-menu-px) + var(--wlkr-space-1));
  border-bottom: var(--wlkr-control-border) solid var(--wlkr-border-subtle);
}

div.wlkr-command-menu { position: relative; display: inline-flex; width: var(--wlkr-command-menu-field-width); max-width: 100%; }
.wlkr-command-menu-field {
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box; display: flex; align-items: center; gap: var(--wlkr-command-menu-gap); width: 100%;
  height: var(--wlkr-command-menu-h); padding: 0 var(--wlkr-command-menu-px);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-md); cursor: text;
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-command-menu[data-size=xs] .wlkr-command-menu-field { border-radius: var(--wlkr-radius-sm); }
.wlkr-command-menu-field:has(.wlkr-shortcut:not([hidden])) { padding-inline-end: calc(var(--wlkr-command-menu-inset) - var(--wlkr-control-border)); }
.wlkr-command-menu-field:has(> .wlkr-command-menu-input:focus) { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

.wlkr-command-menu-field > svg, .wlkr-command-menu-header > svg {
  flex: none; width: var(--wlkr-command-menu-icon); height: var(--wlkr-command-menu-icon); color: var(--wlkr-content-secondary);
}
.wlkr-command-menu-input {
  flex: 1; min-width: 0; width: 100%; height: 100%; padding: 0; border: 0; background: transparent; outline: none;
  color: inherit; font-family: inherit; font-size: var(--wlkr-command-menu-text); font-weight: var(--wlkr-weight-medium);
  line-height: 1; text-overflow: ellipsis;
}
.wlkr-command-menu-input::placeholder { color: var(--wlkr-content-tertiary); opacity: 1; }

.wlkr-command-menu-popup {
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box; position: absolute; inset-inline: 0; top: calc(100% + var(--wlkr-space-1_5)); z-index: var(--wlkr-z-overlay);
  display: flex; flex-direction: column; max-height: var(--wlkr-command-menu-results-height);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); box-shadow: var(--wlkr-shadow-overlay);
  opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(calc(-1 * var(--wlkr-space-0_5)));
  transition: opacity var(--wlkr-duration-base) var(--wlkr-ease-out), transform var(--wlkr-duration-base) var(--wlkr-ease-out), visibility var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-command-menu[data-open=true] .wlkr-command-menu-popup { opacity: 1; visibility: visible; pointer-events: auto; transform: none; }

.wlkr-command-menu-list { box-sizing: border-box; min-height: 0; padding: var(--wlkr-space-1); overflow-y: auto; overscroll-behavior: contain; }
.wlkr-command-menu-group + .wlkr-command-menu-group { margin-top: var(--wlkr-space-1); }
.wlkr-command-menu-heading {
  padding: var(--wlkr-space-1_5) var(--wlkr-command-menu-px) var(--wlkr-space-1);
  color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-medium); line-height: 1.5;
}
.wlkr-command-menu-option, .wlkr-command-menu-empty {
  box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: var(--wlkr-space-3);
  min-height: var(--wlkr-command-menu-h); padding: var(--wlkr-space-0_5) var(--wlkr-command-menu-px);
  border-radius: var(--wlkr-radius-md); color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-command-menu-text); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
}
.wlkr-command-menu-option { cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out); }
.wlkr-command-menu-option[aria-selected=true] { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
.wlkr-command-menu-option:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-command-menu-option-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-command-menu-keys { flex: none; color: var(--wlkr-content-tertiary); font-family: inherit; font-size: var(--wlkr-text-xs); font-variant-numeric: tabular-nums; }
.wlkr-command-menu-empty { justify-content: flex-start; }

@keyframes wlkr-command-menu-in { from { opacity: 0; transform: translateY(var(--wlkr-space-2)) scale(var(--wlkr-command-menu-enter-scale)); } }
@media (hover: hover) and (pointer: fine) {
  .wlkr-command-menu-field:hover { border-color: var(--wlkr-border-strong); }
}
@media (hover: none) {
  .wlkr-command-menu-field > .wlkr-shortcut { display: none; }
  .wlkr-command-menu-field:has(.wlkr-shortcut) { padding-inline-end: var(--wlkr-command-menu-px); }
}
@media (prefers-reduced-motion: reduce) {
  dialog.wlkr-command-menu[open] { animation: none; }
  .wlkr-command-menu-field, .wlkr-command-menu-popup, .wlkr-command-menu-option { transition: none; }
  .wlkr-command-menu-popup, .wlkr-command-menu-option:active { transform: none; }
}
/* Phones zoom into a field set under 16px and never zoom back out. */
@media (pointer: coarse) {
  input.wlkr-command-menu-input { font-size: var(--wlkr-text-lg); }
}
`

function isSubsequence(needle: string, hay: string) {
  let i = 0
  for (let j = 0; j < hay.length && i < needle.length; j++) if (hay[j] === needle[i]) i++
  return i === needle.length
}

/** Items that match the query, kept in order and gathered under their group headings. */
function groupMatches(items: CommandMenuItem[], query: string) {
  const q = query.trim().toLowerCase().replace(/\s+/g, "")
  const groups = new Map<string, CommandMenuItem[]>()
  for (const item of items) {
    const hay = [item.label, ...(item.keywords ?? [])].join(" ").toLowerCase()
    if (q && !isSubsequence(q, hay)) continue
    const name = item.group ?? ""
    const group = groups.get(name)
    if (group) group.push(item)
    else groups.set(name, [item])
  }
  return [...groups].map(([name, entries]) => ({ name, items: entries }))
}

/** A command palette in a modal dialog, or a search field that opens results. Type to filter, arrows to move, Enter to run. */
export function CommandMenu({
  items,
  variant = "dialog",
  size = "default",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placeholder = "Type a command",
  hotkey = "k",
  label = "Command menu",
  className,
}: CommandMenuProps) {
  const inline = variant === "inline"
  const [openState, setOpenState] = React.useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : openState
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const base = React.useId()
  const listId = `${base}-list`
  const optionId = (index: number) => `${base}-option-${index}`

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (next === open) return
      if (!controlled) setOpenState(next)
      onOpenChange?.(next)
    },
    [open, controlled, onOpenChange],
  )

  const groups = React.useMemo(() => groupMatches(items, query), [items, query])
  const flat = React.useMemo(() => groups.flatMap(group => group.items), [groups])
  const active = flat.length ? Math.min(activeIndex, flat.length - 1) : -1

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open, inline])

  React.useEffect(() => {
    if (!hotkey) return
    const key = hotkey.toLowerCase()
    const onKey = (event: KeyboardEvent) => {
      // Only one thing answers a combination: whoever got there first.
      if (event.defaultPrevented || !(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== key) return
      event.preventDefault()
      if (inline) {
        inputRef.current?.focus()
        inputRef.current?.select()
      }
      setOpen(true)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [hotkey, inline, setOpen])

  React.useEffect(() => {
    if (!inline || !open) return
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", dismissOutside)
    return () => document.removeEventListener("pointerdown", dismissOutside)
  }, [inline, open, setOpen])

  React.useEffect(() => {
    if (!open || active < 0) return
    // Scroll the list only; scrollIntoView would move the page as well.
    const option = document.getElementById(`${base}-option-${active}`)
    const list = option?.closest<HTMLElement>(".wlkr-command-menu-list")
    if (!option || !list) return
    const row = option.getBoundingClientRect()
    const view = list.getBoundingClientRect()
    if (active === 0) list.scrollTop = 0
    else if (row.top < view.top) list.scrollTop -= view.top - row.top
    else if (row.bottom > view.bottom) list.scrollTop += row.bottom - view.bottom
  }, [open, active, base])

  const reset = () => {
    setQuery("")
    setActiveIndex(0)
  }

  const run = (item: CommandMenuItem | undefined) => {
    if (!item) return
    setOpen(false)
    if (inline) reset()
    item.onSelect?.()
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return
    if (inline) {
      if (event.key === "Escape" && (open || query)) {
        event.preventDefault()
        event.stopPropagation()
        if (open) setOpen(false)
        else reset()
        return
      }
      if (!open) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          setOpen(true)
        }
        return
      }
    }
    if (!flat.length) return
    const last = flat.length - 1
    const moves: Record<string, number> = { ArrowDown: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }
    if (event.key in moves) {
      event.preventDefault()
      setActiveIndex(moves[event.key])
    } else if (event.key === "Enter") {
      event.preventDefault()
      run(flat[active])
    }
  }

  const field = <input
    ref={inputRef}
    className="wlkr-command-menu-input"
    type="text"
    role="combobox"
    aria-expanded={inline ? open : true}
    aria-controls={listId}
    aria-autocomplete="list"
    aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
    aria-keyshortcuts={hotkey ? `Meta+${hotkey.toUpperCase()} Control+${hotkey.toUpperCase()}` : undefined}
    aria-label={label}
    autoComplete="off"
    autoCapitalize="none"
    enterKeyHint="go"
    spellCheck={false}
    placeholder={placeholder}
    value={query}
    onChange={event => {
      setQuery(event.target.value)
      setActiveIndex(0)
      if (inline) setOpen(true)
    }}
    onFocus={inline ? () => setOpen(true) : undefined}
    onClick={inline ? () => setOpen(true) : undefined}
    onKeyDown={onKeyDown}
  />

  let index = -1
  const list = <div className="wlkr-command-menu-list" id={listId} role="listbox" aria-label={label}>
    {flat.length === 0 && <div className="wlkr-command-menu-empty" role="presentation">No matches</div>}
    {groups.map((group, g) => {
      const headingId = `${base}-group-${g}`
      return <div key={group.name || `_${g}`} className="wlkr-command-menu-group" role="group" aria-labelledby={group.name ? headingId : undefined}>
        {group.name && <div className="wlkr-command-menu-heading" id={headingId} role="presentation">{group.name}</div>}
        {group.items.map(item => {
          const i = ++index
          return <div
            key={item.id}
            id={optionId(i)}
            className="wlkr-command-menu-option"
            role="option"
            aria-selected={i === active}
            onMouseMove={() => { if (i !== active) setActiveIndex(i) }}
            onClick={() => run(item)}
          >
            <span className="wlkr-command-menu-option-label">{item.label}</span>
            {item.shortcut && <kbd className="wlkr-command-menu-keys">{item.shortcut}</kbd>}
          </div>
        })}
      </div>
    })}
  </div>

  return <>
    <style href="wlkr-command-menu" precedence="default">{styles}</style>
    {inline ? <div
      ref={rootRef}
      className={cn("wlkr-command-menu", className)}
      data-size={size}
      data-open={open}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
    >
      <div className="wlkr-command-menu-field" onMouseDown={event => {
        if (event.target === inputRef.current) return
        event.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }}>
        <Search aria-hidden="true" />
        {field}
        {hotkey && <Shortcut keys={`mod+${hotkey}`} size={size === "xs" || size === "sm" ? "sm" : "md"} hidden={query !== ""} aria-hidden="true" />}
      </div>
      {/* Keeps focus in the field while the pointer is on the results. */}
      <div className="wlkr-command-menu-popup" inert={!open} onMouseDown={event => event.preventDefault()}>{list}</div>
    </div> : <dialog
      ref={dialogRef}
      className={cn("wlkr-command-menu", className)}
      data-size={size}
      aria-label={label}
      onClose={() => {
        reset()
        setOpen(false)
      }}
      onClick={event => { if (event.target === event.currentTarget) setOpen(false) }}
      onMouseDown={event => { if (event.target !== inputRef.current) event.preventDefault() }}
    >
      <div className="wlkr-command-menu-header">
        <Search aria-hidden="true" />
        {field}
      </div>
      {list}
    </dialog>}
  </>
}

"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Search } from "lucide-react"
import { Shortcut } from "@/registry/wlkr/shortcut"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, media, press, radius, shadow, space, text, weight, z } from "./tokens.stylex"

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
  /** Where the dialog or the inline field sits: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Sizes only CommandMenu has. Everything else comes from the tokens. */
const local = {
  width: "560px",
  height: "440px",
  top: "12dvh",
  fieldWidth: "280px",
  resultsHeight: "min(320px, 60dvh)",
  lineHeight: 1.25,
  headingLineHeight: 1.5,
}

/** Touch screens have no keyboard to hint at. There is no media token for it yet. */
const touchScreen = "@media (hover: none)"

// The size knobs live on the dialog or the inline wrapper, and every row and field inside reads them.
const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
  },
  xs: {
    "--wlkr-command-menu-h": control.hXs,
    "--wlkr-command-menu-px": control.pxXs,
    "--wlkr-command-menu-text": control.textXs,
    "--wlkr-command-menu-field-text": control.fieldTextXs,
    "--wlkr-command-menu-icon": control.iconXs,
    "--wlkr-command-menu-gap": control.gapXs,
  },
  sm: {
    "--wlkr-command-menu-h": control.hSm,
    "--wlkr-command-menu-px": control.pxSm,
    "--wlkr-command-menu-text": control.textSm,
    "--wlkr-command-menu-field-text": control.fieldTextSm,
    "--wlkr-command-menu-icon": control.iconSm,
    "--wlkr-command-menu-gap": control.gapSm,
  },
  md: {
    "--wlkr-command-menu-h": control.hMd,
    "--wlkr-command-menu-px": control.pxMd,
    "--wlkr-command-menu-text": control.textMd,
    "--wlkr-command-menu-field-text": control.fieldTextMd,
    "--wlkr-command-menu-icon": control.iconMd,
    "--wlkr-command-menu-gap": control.gapMd,
  },
  lg: {
    "--wlkr-command-menu-h": control.hLg,
    "--wlkr-command-menu-px": control.pxLg,
    "--wlkr-command-menu-text": control.textLg,
    "--wlkr-command-menu-field-text": control.fieldTextLg,
    "--wlkr-command-menu-icon": control.iconLg,
    "--wlkr-command-menu-gap": control.gapLg,
  },

  dialog: {
    width: `min(${local.width}, 100vw - ${space[8]})`,
    maxWidth: "none",
    maxHeight: `min(${local.height}, 100dvh - ${local.top} - ${space[4]})`,
    marginTop: local.top,
    marginInline: "auto",
    marginBottom: "auto",
    padding: 0,
    overflow: "hidden",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    boxShadow: shadow.overlay,
    // Opened from the keyboard many times a day, so it appears at once, with no motion. Closed, the browser hides it.
    display: { default: null, ":is([open])": "flex" },
    flexDirection: { default: null, ":is([open])": "column" },
    "::backdrop": { backgroundColor: color.surfaceScrim },
  },
  header: {
    display: "flex",
    flex: "none",
    alignItems: "center",
    gap: "var(--wlkr-command-menu-gap)",
    height: `calc(var(--wlkr-command-menu-h) + ${space[3]})`,
    paddingBlock: 0,
    paddingInline: `calc(var(--wlkr-command-menu-px) + ${space[1]})`,
    borderBottomWidth: control.border,
    borderBottomStyle: "solid",
    borderBottomColor: color.borderSubtle,
  },

  inline: {
    position: "relative",
    display: "inline-flex",
    width: local.fieldWidth,
    maxWidth: "100%",
  },
  field: {
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: "var(--wlkr-command-menu-gap)",
    width: "100%",
    height: "var(--wlkr-command-menu-h)",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    cursor: "text",
    transitionProperty: { default: "background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  /** Idle, the field washes faintly under the pointer. */
  fieldIdle: {
    backgroundColor: { default: null, [media.hover]: { default: null, ":hover": color.fillSubtle } },
    boxShadow: { default: null, [media.hover]: { default: null, ":hover": `0 0 0 ${space["1_5"]} ${color.fillSubtle}` } },
  },
  /** While typing, the wash firms up and spreads past the field's edge. */
  fieldFocused: {
    backgroundColor: color.fillHover,
    boxShadow: `0 0 0 ${space["1_5"]} ${color.fillHover}`,
  },
  /** On touch screens the keyboard hint hides, and the field keeps its room at the end. */
  fieldHinted: { paddingInlineEnd: { default: null, [touchScreen]: "var(--wlkr-command-menu-px)" } },
  icon: {
    flex: "none",
    width: "var(--wlkr-command-menu-icon)",
    height: "var(--wlkr-command-menu-icon)",
    color: color.contentSecondary,
  },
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
    fontSize: "var(--wlkr-command-menu-field-text)",
    fontWeight: weight.medium,
    lineHeight: 1,
    textOverflow: "ellipsis",
    "::placeholder": { color: color.contentTertiary, opacity: 1 },
  },

  popup: {
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    position: "absolute",
    insetInline: 0,
    top: `calc(100% + ${space["1_5"]})`,
    zIndex: z.overlay,
    display: "flex",
    flexDirection: "column",
    maxHeight: local.resultsHeight,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    boxShadow: shadow.overlay,
    visibility: "hidden",
    pointerEvents: "none",
  },
  popupOpen: { visibility: "visible", pointerEvents: "auto" },

  list: {
    boxSizing: "border-box",
    minHeight: 0,
    padding: space[1],
    overflowY: "auto",
    overscrollBehavior: "contain",
  },
  groupNext: { marginTop: space[1] },
  heading: {
    paddingTop: space["1_5"],
    paddingBottom: space[1],
    paddingInline: "var(--wlkr-command-menu-px)",
    color: color.contentSecondary,
    fontSize: text.xs,
    fontWeight: weight.medium,
    lineHeight: local.headingLineHeight,
  },
  /** A result row, and the empty message that takes its place. */
  row: {
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space[3],
    minHeight: "var(--wlkr-command-menu-h)",
    paddingBlock: space["0_5"],
    paddingInline: "var(--wlkr-command-menu-px)",
    borderRadius: radius.md,
    color: color.contentSecondary,
    fontSize: "var(--wlkr-command-menu-text)",
    fontWeight: weight.medium,
    lineHeight: local.lineHeight,
  },
  option: {
    cursor: "pointer",
    touchAction: "manipulation",
    userSelect: "none",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  active: { backgroundColor: color.fillHover, color: color.contentPrimary },
  label: {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  keys: {
    flex: "none",
    color: color.contentTertiary,
    fontFamily: "inherit",
    fontSize: text.xs,
    fontVariantNumeric: "tabular-nums",
  },
  empty: { justifyContent: "flex-start" },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const

/** Whether the screen has no hover, so there is no keyboard to hint at. False on the server and in the first render. */
const touchQuery = touchScreen.slice("@media ".length)
function subscribeTouch(change: () => void) {
  const query = window.matchMedia(touchQuery)
  query.addEventListener("change", change)
  return () => query.removeEventListener("change", change)
}
function useTouch() {
  return React.useSyncExternalStore(subscribeTouch, () => window.matchMedia(touchQuery).matches, () => false)
}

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
  xstyle,
}: CommandMenuProps) {
  const inline = variant === "inline"
  const [openState, setOpenState] = React.useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : openState
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [focused, setFocused] = React.useState(false)
  const touch = useTouch()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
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
    const list = listRef.current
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
    {...stylex.props(styles.input)}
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
    onFocus={inline ? () => {
      setFocused(true)
      setOpen(true)
    } : undefined}
    onBlur={inline ? () => setFocused(false) : undefined}
    onClick={inline ? () => setOpen(true) : undefined}
    onKeyDown={onKeyDown}
  />

  let index = -1
  const list = <div ref={listRef} {...stylex.props(styles.list)} id={listId} role="listbox" aria-label={label}>
    {flat.length === 0 && <div {...stylex.props(styles.row, styles.empty)} role="presentation">No matches</div>}
    {groups.map((group, g) => {
      const headingId = `${base}-group-${g}`
      return <div key={group.name || `_${g}`} {...stylex.props(g > 0 && styles.groupNext)} role="group" aria-labelledby={group.name ? headingId : undefined}>
        {group.name && <div {...stylex.props(styles.heading)} id={headingId} role="presentation">{group.name}</div>}
        {group.items.map(item => {
          const i = ++index
          return <div
            key={item.id}
            id={optionId(i)}
            {...stylex.props(styles.row, styles.option, i === active && styles.active)}
            role="option"
            aria-selected={i === active}
            onMouseMove={() => { if (i !== active) setActiveIndex(i) }}
            onClick={() => run(item)}
          >
            <span {...stylex.props(styles.label)}>{item.label}</span>
            {item.shortcut && <kbd {...stylex.props(styles.keys)}>{item.shortcut}</kbd>}
          </div>
        })}
      </div>
    })}
  </div>

  const sx = stylex.props(styles.root, sizeStyle[size], inline ? styles.inline : styles.dialog, xstyle)
  const rootClass = className ? `${sx.className ?? ""} ${className}` : sx.className
  const icon = <Search aria-hidden="true" {...stylex.props(styles.icon)} />

  return inline ? <div
    ref={rootRef}
    {...sx}
    className={rootClass}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
  >
    <div {...stylex.props(styles.field, focused ? styles.fieldFocused : styles.fieldIdle, Boolean(hotkey) && styles.fieldHinted)} onMouseDown={event => {
      if (event.target === inputRef.current) return
      event.preventDefault()
      inputRef.current?.focus()
      setOpen(true)
    }}>
      {icon}
      {field}
      {hotkey && <Shortcut keys={`mod+${hotkey}`} size={size === "xs" || size === "sm" ? "sm" : "md"} hidden={query !== "" || touch} aria-hidden="true" />}
    </div>
    {/* Keeps focus in the field while the pointer is on the results. */}
    <div {...stylex.props(styles.popup, open && styles.popupOpen)} inert={!open} onMouseDown={event => event.preventDefault()}>{list}</div>
  </div> : <dialog
    ref={dialogRef}
    {...sx}
    className={rootClass}
    aria-label={label}
    onClose={() => {
      reset()
      setOpen(false)
    }}
    onClick={event => { if (event.target === event.currentTarget) setOpen(false) }}
    onMouseDown={event => { if (event.target !== inputRef.current) event.preventDefault() }}
  >
    <div {...stylex.props(styles.header)}>
      {icon}
      {field}
    </div>
    {list}
  </dialog>
}

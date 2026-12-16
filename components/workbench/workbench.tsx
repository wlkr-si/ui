"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Menu as MenuIcon } from "lucide-react"
import { useDisplayTheme } from "@/hooks/use-display-theme"
import { Button } from "@/registry/wlkr/button"
import { Menu } from "@/registry/wlkr/menu"
import { Picker, type PickerProps } from "@/registry/wlkr/picker"
import { Sheet } from "@/registry/wlkr/sheet"
import { Shortcut } from "@/registry/wlkr/shortcut"
import s from "./workbench.module.css"

/* The workbench skeleton (shadcn's designer shell): a rail of settings on the left with its actions pinned at the
   foot, a large framed canvas, and on wide screens a code panel on the right. On a phone the canvas comes first
   and the rail folds into a bottom strip of fields that scrolls sideways. Nothing here knows what is being tuned. */

const subscribeMedia = (query: string) => (callback: () => void) => {
  const list = window.matchMedia(query)
  list.addEventListener("change", callback)
  return () => list.removeEventListener("change", callback)
}
function useMedia(query: string, server = false) {
  const subscribe = React.useMemo(() => subscribeMedia(query), [query])
  return React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => server)
}

const WorkbenchContext = React.createContext({ phone: false, hover: true })

/* Where the registry components sit. Their own styles win over this file's classes, so sizes they set themselves
   (a field's width, a button's flex) change through xstyle. The phone query matches the module's. */
const PHONE = "@media (max-width: 640px)"
const layout = stylex.create({
  /** A field fills the rail; on a phone it is one stop in the sideways strip. */
  field: { width: { default: "100%", [PHONE]: "144px" } },
  /** The actions fill the rail; on a phone they share the row. */
  action: { width: "100%", flex: { default: "none", [PHONE]: "1 1 0" } },
})

/** A Picker that opens beside the rail on wide screens and above the strip on a phone, where it does not preview on touch. */
export function WorkbenchPicker({ onPreview, ...props }: Omit<PickerProps, "side" | "align" | "sideOffset">) {
  const { phone, hover } = React.useContext(WorkbenchContext)
  return <Picker
    {...props}
    className={s.field}
    xstyle={layout.field}
    side={phone ? "top" : "right"}
    align={phone ? "center" : "start"}
    sideOffset={phone ? 8 : 20}
    onPreview={hover ? onPreview : undefined}
  />
}

/** A pause between groups of settings. It is space, not a line, and disappears in the phone strip. */
export function WorkbenchDivider() {
  return <div className={s.divider} role="presentation" />
}

export type WorkbenchHistory = {
  undo: () => void
  redo: () => void
  reset: () => void
  canUndo: boolean
  canRedo: boolean
}

export type WorkbenchCode = {
  /** Heading of the panel and the sheet, such as "Get Code". */
  title: string
  description: string
  content: React.ReactNode
}

export type WorkbenchProps = {
  /** Names the settings rail for assistive technology, such as "Typeset settings". */
  label: string
  /** WorkbenchPicker fields, with WorkbenchDivider between groups. */
  controls: React.ReactNode
  onShuffle: () => void
  history: WorkbenchHistory
  /** Names the canvas region, such as "Sample article". */
  canvasLabel: string
  canvas: React.ReactNode
  /** Hides the canvas content until the settings are read from the address, so a reload does not flash the defaults. */
  ready?: boolean
  code: WorkbenchCode
  /** "panel" keeps the code beside the canvas on wide screens; "sheet" always opens it from the Get Code button. */
  codeMode?: "panel" | "sheet"
}

/** Keys pressed while a list or menu has focus belong to that list (its type-ahead), not to the page. */
function fromPage(run: () => void) {
  return () => {
    if (document.activeElement?.closest("[role=menu], [role=dialog]")) return
    run()
  }
}

function RailMenu({ onShuffle, history }: Pick<WorkbenchProps, "onShuffle" | "history">) {
  const { dark, setMode } = useDisplayTheme()
  const toggleTheme = () => setMode(dark ? "light" : "dark")
  const item = (text: string, keys: string, run: () => void) => <span className={s.menuRow}>
    <span>{text}</span>
    <Shortcut keys={keys} size="sm" onTrigger={fromPage(run)} />
  </span>
  return <Menu
    align="start"
    size="sm"
    label="Workbench actions"
    className={s.menu}
    trigger={<Button variant="ghost" size="sm"><MenuIcon aria-hidden="true" />Menu</Button>}
    items={[
      { id: "shuffle", label: item("Shuffle", "r", onShuffle), onSelect: onShuffle },
      { id: "theme", label: item(dark ? "Light mode" : "Dark mode", "d", toggleTheme), onSelect: toggleTheme },
      { id: "s1", type: "separator" },
      { id: "undo", label: item("Undo", "mod+z", history.undo), onSelect: history.undo, disabled: !history.canUndo },
      { id: "redo", label: item("Redo", "mod+shift+z", history.redo), onSelect: history.redo, disabled: !history.canRedo },
      { id: "s2", type: "separator" },
      { id: "reset", label: item("Reset", "shift+r", history.reset), onSelect: history.reset },
    ]}
  />
}

export function Workbench({ label, controls, onShuffle, history, canvasLabel, canvas, ready = true, code, codeMode = "panel" }: WorkbenchProps) {
  const phone = useMedia("(max-width: 640px)")
  const hover = useMedia("(hover: hover) and (pointer: fine)", true)
  const [codeOpen, setCodeOpen] = React.useState(false)
  const context = React.useMemo(() => ({ phone, hover }), [phone, hover])
  const titleId = React.useId()

  return <WorkbenchContext.Provider value={context}>
    <div className={s.workbench} data-code={codeMode}>
      <section className={s.rail} aria-label={label}>
        <div className={s.railHead}><RailMenu onShuffle={onShuffle} history={history} /></div>
        <div className={s.controls}>{controls}</div>
        <div className={s.actions}>
          <Button variant="secondary" size="lg" className={s.action} xstyle={layout.action} onClick={onShuffle}>Shuffle</Button>
          {/* Hidden beside the code panel. The wrapper hides it, since a class cannot outweigh the button's own display. */}
          <span className={s.getCode}>
            <Button variant="secondary" size="lg" className={s.action} xstyle={layout.action} onClick={() => setCodeOpen(true)} aria-haspopup="dialog">{code.title}</Button>
          </span>
        </div>
      </section>
      <section className={s.canvas} aria-label={canvasLabel} tabIndex={0} data-ready={ready}>
        {canvas}
      </section>
      {codeMode === "panel" && <aside className={s.panel} aria-labelledby={titleId}>
        <div className={s.panelHead}>
          <h2 id={titleId} className={s.panelTitle}>{code.title}</h2>
          <p className={s.panelDescription}>{code.description}</p>
        </div>
        <div className={s.panelBody}>{!phone && code.content}</div>
      </aside>}
      <Sheet
        open={codeOpen}
        onOpenChange={setCodeOpen}
        side={phone ? "bottom" : "right"}
        title={code.title}
        description={code.description}
      >
        {code.content}
      </Sheet>
    </div>
  </WorkbenchContext.Provider>
}

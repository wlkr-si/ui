"use client"

import * as React from "react"

/** One setting the page address carries. With `values`, anything else in the address falls back to the default. */
export type WorkbenchSetting = { default: string; values?: readonly string[] }
export type WorkbenchSchema = Record<string, WorkbenchSetting>
export type WorkbenchValues<S extends WorkbenchSchema> = { [K in keyof S]: string }
export type WorkbenchPreview<S extends WorkbenchSchema> = { key: keyof S; value: string } | null

const HISTORY_LIMIT = 50

function defaults<S extends WorkbenchSchema>(schema: S) {
  return Object.fromEntries(Object.entries(schema).map(([key, setting]) => [key, setting.default])) as WorkbenchValues<S>
}

function valid(setting: WorkbenchSetting, value: string | null): value is string {
  return value !== null && value !== "" && (!setting.values || setting.values.includes(value))
}

function readAddress<S extends WorkbenchSchema>(schema: S) {
  const params = new URLSearchParams(window.location.search)
  const values = defaults(schema)
  for (const [key, setting] of Object.entries(schema)) {
    const value = params.get(key)
    if (valid(setting, value)) (values as Record<string, string>)[key] = value
  }
  return values
}

/** Writes only the settings that differ from their defaults, keeping any other parameters and the hash. */
function writeAddress<S extends WorkbenchSchema>(schema: S, values: WorkbenchValues<S>) {
  const url = new URL(window.location.href)
  for (const [key, setting] of Object.entries(schema)) {
    const value = values[key]
    if (value === setting.default) url.searchParams.delete(key)
    else url.searchParams.set(key, value)
  }
  const next = url.pathname + url.search + url.hash
  if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(null, "", next)
}

const same = <S extends WorkbenchSchema>(a: WorkbenchValues<S>, b: WorkbenchValues<S>) => Object.keys(a).every(key => a[key] === b[key])

/**
 * The settings of a workbench page, kept in the page address so a reload or a shared link shows the same thing.
 * Changes replace the history entry rather than adding one; undo and redo walk an in-memory list of snapshots.
 * `shown` is `values` with any live preview applied: render from it, and write from `values`.
 * Until `ready` is true the page shows the defaults, because a static page cannot read the address before it hydrates.
 */
export function useWorkbenchState<S extends WorkbenchSchema>(schema: S) {
  const [state, setState] = React.useState(() => ({ values: defaults(schema), past: [] as WorkbenchValues<S>[], future: [] as WorkbenchValues<S>[], ready: false }))
  const [preview, setPreview] = React.useState<WorkbenchPreview<S>>(null)
  const ready = state.ready

  React.useEffect(() => {
    const sync = () => setState(current => ({ ...current, values: readAddress(schema), ready: true }))
    // The address is outside React and a static page cannot read it before hydrating, so it is read once here.
    sync()
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [schema])

  React.useEffect(() => {
    if (ready) writeAddress(schema, state.values)
  }, [ready, schema, state.values])

  const commit = React.useCallback((next: (values: WorkbenchValues<S>) => WorkbenchValues<S>) => {
    setPreview(null)
    setState(current => {
      const values = next(current.values)
      if (same(values, current.values)) return current
      return { ...current, values, past: [...current.past, current.values].slice(-HISTORY_LIMIT), future: [] }
    })
  }, [])

  const set = React.useCallback((key: keyof S, value: string) => commit(values => ({ ...values, [key]: value })), [commit])
  const setMany = React.useCallback((patch: Partial<WorkbenchValues<S>>) => commit(values => ({ ...values, ...patch })), [commit])
  const reset = React.useCallback(() => commit(() => defaults(schema)), [commit, schema])
  const undo = React.useCallback(() => setState(current => {
    const previous = current.past.at(-1)
    return previous ? { ...current, values: previous, past: current.past.slice(0, -1), future: [current.values, ...current.future] } : current
  }), [])
  const redo = React.useCallback(() => setState(current => {
    const next = current.future[0]
    return next ? { ...current, values: next, past: [...current.past, current.values], future: current.future.slice(1) } : current
  }), [])

  const shown = React.useMemo(() => preview ? { ...state.values, [preview.key]: preview.value } : state.values, [preview, state.values])
  const isDefault = React.useMemo(() => same(state.values, defaults(schema)), [schema, state.values])

  return {
    values: state.values, shown, ready, isDefault,
    set, setMany, reset, undo, redo,
    canUndo: state.past.length > 0, canRedo: state.future.length > 0,
    /** Pass as a Picker's onPreview: `onPreview={value => preview("size", value)}`. */
    preview: React.useCallback((key: keyof S, value: string | null) => setPreview(value === null ? null : { key, value }), []),
  }
}

/** Picks one item at random, never `not` when there is another choice. */
export function pick<T>(items: readonly T[], not?: T): T {
  const pool = items.length > 1 && not !== undefined ? items.filter(item => item !== not) : items
  return pool[Math.floor(Math.random() * pool.length)]
}

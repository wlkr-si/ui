"use client"

import * as React from "react"
import { Check, Maximize2, Monitor, RotateCw, Smartphone, Tablet, Terminal, X } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Segmented } from "@/registry/wlkr/segmented"
import { Separator } from "@/registry/wlkr/separator"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import { BlockCode } from "./block-code"
import type { BlockView } from "./load"
import s from "./blocks.module.css"

const sizes = [
  { value: "desktop", label: "Desktop", icon: Monitor, width: 1440 },
  { value: "tablet", label: "Tablet", icon: Tablet, width: 768 },
  { value: "phone", label: "Phone", icon: Smartphone, width: 375 },
] as const
type Size = (typeof sizes)[number]["value"]
/** Below this much room Desktop renders a 1440px page scaled down; from it, Desktop is the room itself. */
const FILL_FROM = 1024
const NARROW = "(max-width: 767.98px)"
function subscribeNarrow(onChange: () => void) {
  const query = matchMedia(NARROW)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

/** One block: Preview or Code, its description, three screen sizes, full screen, reload and the install line. */
export function BlockViewer({ block }: { block: BlockView }) {
  const [view, setView] = React.useState<"preview" | "code">("preview")
  const [chosen, setSize] = React.useState<Size>()
  // Until a size is chosen, a phone-width screen shows the phone layout: a 1440px page at a quarter scale is unreadable.
  const narrow = React.useSyncExternalStore(subscribeNarrow, () => matchMedia(NARROW).matches, () => false)
  const size = chosen ?? (narrow ? "phone" : "desktop")
  const [reload, setReload] = React.useState(0)
  const preview = `/blocks/${block.slug}/preview`

  return <section id={block.slug} className={s.viewer} aria-label={block.name} style={{ "--block-h": block.height } as React.CSSProperties}>
    <TooltipProvider>
      <div className={s.toolbar}>
        <Segmented
          size="sm"
          aria-label={`${block.name}: view`}
          options={[{ value: "preview", label: "Preview" }, { value: "code", label: "Code" }]}
          value={view}
          onValueChange={next => setView(next as "preview" | "code")}
        />
        <Separator orientation="vertical" className={s.separator} />
        <p className={s.title}>
          <a className={s.description} href={`#${block.slug}`} title={block.description}>{block.description}</a>
          {block.fresh && <span className={s.fresh}>New</span>}
          <span className={s.slug}>{block.slug}</span>
        </p>
        <div className={s.tools}>
          <Segmented
            size="sm"
            aria-label={`${block.name}: screen size`}
            options={sizes.map(option => ({ value: option.value, label: <><option.icon aria-hidden="true" /><span className="sr-only">{option.label}</span></> }))}
            value={size}
            onValueChange={next => { setSize(next as Size); setView("preview") }}
          />
          <Tooltip label="Open full screen">
            <Button asChild size="icon-sm" variant="ghost" aria-label={`Open ${block.name} full screen in a new tab`}>
              <a href={preview} target="_blank" rel="noopener"><Maximize2 aria-hidden="true" /></a>
            </Button>
          </Tooltip>
          <Tooltip label="Reload preview">
            <Button size="icon-sm" variant="ghost" aria-label={`Reload the ${block.name} preview`} onClick={() => { setReload(value => value + 1); setView("preview") }}>
              <RotateCw aria-hidden="true" />
            </Button>
          </Tooltip>
        </div>
        <Separator orientation="vertical" className={s.separator} />
        <InstallButton slug={block.slug} target={block.installTarget} />
      </div>
      <div className={s.stage} hidden={view !== "preview"}>
        <BlockFrame title={`${block.name} preview`} src={preview} size={size} auto={!chosen} height={block.height} reload={reload} />
      </div>
      {view === "code" && <BlockCode name={block.name} files={block.files} />}
    </TooltipProvider>
  </section>
}

/** The live page at a true screen width, scaled down only when the room is narrower than that width. */
function BlockFrame({ title, src, size, auto, height, reload }: { title: string; src: string; size: Size; auto: boolean; height: number; reload: number }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [room, setRoom] = React.useState<number>()
  const [loaded, setLoaded] = React.useState<number>()
  React.useEffect(() => {
    const element = box.current?.parentElement
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const fill = size === "desktop" && room !== undefined && room >= FILL_FROM
  const width = fill ? room : sizes.find(option => option.value === size)!.width
  const scale = room === undefined ? 0 : Math.min(1, room / width)
  const frameStyle = { "--frame-w": width, "--frame-h": height } as React.CSSProperties
  const iframeStyle: React.CSSProperties = fill
    ? { width: "100%", height: "100%" }
    : { width, height, transform: scale < 1 ? `scale(${scale})` : undefined }

  return <div ref={box} className={s.frame} data-size={size} data-auto={auto || undefined} style={frameStyle}>
    {scale > 0 && <iframe
      key={reload}
      title={title}
      src={src}
      loading="lazy"
      style={iframeStyle}
      data-loaded={loaded === reload || undefined}
      onLoad={() => setLoaded(reload)}
    />}
  </div>
}

const managers: Record<string, { run: string; short: string }> = {
  pnpm: { run: "pnpm dlx shadcn@latest add", short: "pnpm dlx shadcn add" },
  npm: { run: "npx shadcn@latest add", short: "npx shadcn add" },
  yarn: { run: "yarn dlx shadcn@latest add", short: "yarn dlx shadcn add" },
  bun: { run: "bunx --bun shadcn@latest add", short: "bunx shadcn add" },
}
// The same choice the docs' install lines store.
const KEY = "wlkr-package-manager"
const EVENT = "wlkr-package-manager-change"
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(EVENT, onChange)
  return () => { window.removeEventListener("storage", onChange); window.removeEventListener(EVENT, onChange) }
}
function readManager() {
  try { const stored = localStorage.getItem(KEY); return stored && stored in managers ? stored : "pnpm" } catch { return "pnpm" }
}

/** The install line as a button: shows the short form, copies the full command in the package manager last chosen on the site. */
function InstallButton({ slug, target }: { slug: string; target: string }) {
  const manager = managers[React.useSyncExternalStore(subscribe, readManager, () => "pnpm")]
  const command = `${manager.run} ${target}`
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(command); setState("copied") } catch { setState("failed") }
    timer.current = setTimeout(() => setState("idle"), 2000)
  }
  const Icon = state === "copied" ? Check : state === "failed" ? X : Terminal
  return <>
    <Tooltip label={command}>
      <Button size="sm" variant="secondary" className={s.install} onClick={copy} aria-label={`Copy the install command: ${command}`}>
        <Icon aria-hidden="true" /><code>{manager.short} {slug}</code>
      </Button>
    </Tooltip>
    <span role="status" className={s.status}>{state === "copied" ? "Install command copied." : state === "failed" ? "Could not copy. The command is " + command : ""}</span>
  </>
}

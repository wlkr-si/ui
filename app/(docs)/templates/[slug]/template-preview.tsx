"use client"

import { useEffect, useRef, useState } from "react"
import { Maximize2, Monitor, Moon, Smartphone, Sun, Tablet } from "lucide-react"
import { useDisplayTheme } from "@/hooks/use-display-theme"
import { Button } from "@/registry/wlkr/button"
import styles from "./template-preview.module.css"

const devices = [
  { label: "Desktop", width: 1024, icon: Monitor },
  { label: "Tablet", width: 768, icon: Tablet },
  { label: "Phone", width: 375, icon: Smartphone },
] as const
const frameHeight = 480

export function TemplatePreview({ label, url }: { label: string; url: string }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [available, setAvailable] = useState<number>()
  const [selected, setSelected] = useState<(typeof devices)[number]>()
  const [selectedTheme, setTheme] = useState<"light" | "dark">()
  const { dark } = useDisplayTheme()
  const theme = selectedTheme ?? (dark === null ? undefined : dark ? "dark" : "light")
  const device = selected ?? (available !== undefined && available < devices[1].width ? devices[2] : devices[0])
  const scale = available === undefined ? 1 : Math.min(1, available / device.width)
  const src = theme ? `${url}?theme=${theme}` : url

  useEffect(() => {
    const element = viewport.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div className="doc-preview">
    <div className={`doc-preview-bar ${styles.bar}`}>
      <div className={styles.controls} role="group" aria-label="Preview width">
        {devices.map(option => <Button
          key={option.label}
          size="icon"
          variant="ghost"
          aria-label={`${option.label} (${option.width} px)`}
          aria-pressed={option === device}
          title={`${option.label} (${option.width} px)`}
          onClick={() => setSelected(option)}
        ><option.icon aria-hidden="true" /></Button>)}
      </div>
      <div className={styles.controls}>
        <div className={styles.controls} role="group" aria-label="Preview theme">
          <Button size="icon" variant="ghost" aria-label="Light preview" aria-pressed={theme === "light"} title="Light preview" onClick={() => setTheme("light")}><Sun aria-hidden="true" /></Button>
          <Button size="icon" variant="ghost" aria-label="Dark preview" aria-pressed={theme === "dark"} title="Dark preview" onClick={() => setTheme("dark")}><Moon aria-hidden="true" /></Button>
        </div>
        <Button asChild size="icon" variant="ghost" aria-label="Open full-screen preview" title="Open full-screen preview">
          <a href={src}><Maximize2 aria-hidden="true" /></a>
        </Button>
      </div>
    </div>
    <div ref={viewport} className={styles.viewport}>
      <div className={styles.viewportInner} style={{ width: device.width * scale, height: frameHeight * scale }}>
        <iframe title={`${label} preview`} src={src} width={device.width} height={frameHeight} style={{ transform: `scale(${scale})` }} />
      </div>
    </div>
  </div>
}

"use client"

import { useState } from "react"
import { Maximize2, Monitor, Moon, Smartphone, Sun, Tablet } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { ScaledFrame, useAvailableWidth, usePreviewTheme, type PreviewTheme } from "../scaled-frame"
import styles from "./template-preview.module.css"

const devices = [
  { label: "Desktop", width: 1440, height: 900, icon: Monitor },
  { label: "Tablet", width: 768, height: 800, icon: Tablet },
  { label: "Phone", width: 375, height: 740, icon: Smartphone },
] as const

export function TemplatePreview({ label, url }: { label: string; url: string }) {
  const [viewport, available] = useAvailableWidth()
  const [selected, setSelected] = useState<(typeof devices)[number]>()
  const [selectedTheme, setTheme] = useState<PreviewTheme>()
  const theme = usePreviewTheme(selectedTheme)
  const device = selected ?? (available !== undefined && available < devices[1].width ? devices[2] : devices[0])
  const src = theme ? `${url}?theme=${theme}` : url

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
    <div ref={viewport} className={styles.viewport} data-auto={selected ? undefined : ""}>
      <ScaledFrame title={`${label} preview`} src={theme && src} width={device.width} height={device.height} available={available} />
    </div>
  </div>
}

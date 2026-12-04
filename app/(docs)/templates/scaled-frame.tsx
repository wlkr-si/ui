"use client"

import { useEffect, useRef, useState } from "react"
import type * as React from "react"
import { useDisplayTheme } from "@/hooks/use-display-theme"
import styles from "./scaled-frame.module.css"

export type PreviewTheme = "light" | "dark"

/** The theme a preview should open in: the site's, once it is known. */
export function usePreviewTheme(chosen?: PreviewTheme): PreviewTheme | undefined {
  const { dark } = useDisplayTheme()
  return chosen ?? (dark === null ? undefined : dark ? "dark" : "light")
}

/** Measures the element a frame has to fit inside. */
export function useAvailableWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number>()
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** A page rendered at a true screen size, then scaled down to the room there is. */
export function ScaledFrame({ title, src, width, height, available, decorative = false }: {
  title: string
  /** Left out until the theme is known, so the page is only loaded once. */
  src?: string
  width: number
  height: number
  available?: number
  /** A picture of the page: no focus, no pointer, hidden from screen readers. */
  decorative?: boolean
}) {
  const scale = available === undefined ? 0 : Math.min(1, available / width)
  // The box takes its final size from CSS, so it is in place before the room is measured and the page arrives.
  return <div className={styles.frame} style={{ "--frame-w": width, "--frame-h": height } as React.CSSProperties}>
    {src && scale > 0 && <iframe
      title={title}
      src={src}
      width={width}
      height={height}
      style={{ transform: `scale(${scale})` }}
      loading={decorative ? "lazy" : undefined}
      tabIndex={decorative ? -1 : undefined}
      aria-hidden={decorative || undefined}
      inert={decorative || undefined}
    />}
  </div>
}

"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { GlassShape, GlassSun } from "./cut-glass-light"
import { lightScene, type GlassState } from "./cut-glass-scene"
import { wlkrName } from "./cut-glass-shapes"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, media } from "./tokens.stylex"

export { wlkrName, wlkrSymbol } from "./cut-glass-shapes"
export type { GlassShape, GlassSun } from "./cut-glass-light"

export type CutGlassProps = Omit<React.ComponentProps<"div">, "children" | "ref" | "style"> & {
  label: string
  shape?: GlassShape
  sun?: GlassSun
  follow?: boolean
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: { position: "relative" },
  ratio: (ratio: string) => ({ aspectRatio: ratio }),
  flat: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    overflow: "visible",
    fill: color.fillSecondary,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.slower,
    transitionTimingFunction: ease.out,
  },
  solid: { fill: color.contentPrimary },
  gone: { opacity: 0 },
  canvas: {
    position: "absolute",
    display: "block",
    maxWidth: "none",
    color: color.surfacePage,
    opacity: 0,
    pointerEvents: "none",
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.slower,
    transitionTimingFunction: ease.out,
  },
  lit: { opacity: 1 },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function CutGlass({ label, shape = wlkrName, sun = [0.55, -0.62], follow = true, className, xstyle, ...props }: CutGlassProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const [state, setState] = React.useState<GlassState>("waiting")
  const [sunX, sunY] = sun

  React.useEffect(() => {
    const root = rootRef.current, canvas = canvasRef.current
    if (!root || !canvas) return
    return lightScene(root, canvas, { shape, sun: [sunX, sunY], follow, onState: setState })
  }, [shape, sunX, sunY, follow])

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-glass={state} {...props} {...withClass(stylex.props(styles.root, styles.ratio(`${shape.width} / ${shape.height}`), xstyle), className)}>
      <svg viewBox={`${shape.x ?? 0} ${shape.y ?? 0} ${shape.width} ${shape.height}`} aria-hidden="true" {...stylex.props(styles.flat, state === "flat" && styles.solid, state === "lit" && styles.gone)}>
        {shape.flat ? <path d={shape.flat} /> : shape.paths.map((path) => <path key={path} d={path} />)}
      </svg>
      <canvas ref={canvasRef} aria-hidden="true" {...stylex.props(styles.canvas, state === "lit" && styles.lit)} />
    </div>
  )
}

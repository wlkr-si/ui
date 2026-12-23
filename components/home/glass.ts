import { light } from "./light.mjs"

type Sun = [number, number]
const resting: Sun = [0.55, -0.62]
const isNight = () => document.documentElement.classList.contains("dark")
const canDraw = () => Boolean(document.createElement("canvas").getContext("webgl2")?.getExtension("EXT_color_buffer_float"))

function sliver(length: number, radius: number, angle: number, x: number, y: number) {
  const cos = Math.cos(angle), sin = Math.sin(angle), steps = 60
  const edge = (side: number) => Array.from({ length: steps + 1 }, (_, step) => {
    const t = side * ((step / steps) * 2 - 1), along = (t * length) / 2, across = side * radius * (1 - Math.abs(t) ** 2.3)
    return `${(x + across * cos - along * sin).toFixed(2)} ${(y + across * sin + along * cos).toFixed(2)}`
  })
  return new Path2D("M" + [...edge(1), ...edge(-1)].join("L") + "Z")
}

export function shineSliver(canvas: HTMLCanvasElement, area: HTMLElement) {
  const { clientWidth: width, clientHeight: height } = canvas
  if (!width || !canDraw()) return () => {}
  const scale = Math.min(2, devicePixelRatio || 1), radius = height * 0.115
  const shape = sliver(height * 0.8, radius, 0.2, width / 2, height * 0.46)
  const field = light.cast((context: CanvasRenderingContext2D) => {
    context.scale(scale, scale)
    context.fill(shape)
  }, Math.round(width * scale), Math.round(height * scale), radius * 1.24 * scale)
  const walls = new Map<boolean, HTMLCanvasElement>()
  const paint = (sun: Sun, moving: boolean) => {
    const night = isNight()
    if (!walls.has(night)) walls.set(night, light.page(Math.round(width * scale), Math.round(height * scale), null, night ? "#010101" : "#ffffff"))
    light(canvas, {
      scale, sun, night, wall: walls.get(night), height: field, back: 0, gap: radius * 0.72, fan: 0.38, disp: 0.12, soft: 0.8, glow: 0.8,
      density: moving ? 1.5 : 0.8,
      strength: night ? 0.6 : 0.85,
      stain: night ? [0.002, 0.001, 0.0005] : [0.25 / radius, 0.1 / radius, 0.085 / radius],
    })
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)")
  let sun = resting, aim = resting, request = 0, seen = true
  const frame = () => {
    sun = [sun[0] + (aim[0] - sun[0]) * 0.07, sun[1] + (aim[1] - sun[1]) * 0.07]
    const moving = Math.abs(aim[0] - sun[0]) + Math.abs(aim[1] - sun[1]) > 0.004
    paint(sun, moving)
    request = moving && seen ? requestAnimationFrame(frame) : 0
  }
  const wake = () => { request ||= requestAnimationFrame(frame) }
  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || still.matches || !seen) return
    aim = [0.95 - (event.clientX / innerWidth) * 1.5, -1 + (event.clientY / innerHeight) * 0.9]
    wake()
  }
  const settle = () => { aim = resting; if (seen) wake() }
  const theme = new MutationObserver(wake)
  const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting })
  theme.observe(document.documentElement, { attributeFilter: ["class"] })
  sight.observe(canvas)
  area.addEventListener("pointermove", follow)
  area.addEventListener("pointerleave", settle)
  wake()
  return () => {
    cancelAnimationFrame(request)
    theme.disconnect()
    sight.disconnect()
    area.removeEventListener("pointermove", follow)
    area.removeEventListener("pointerleave", settle)
  }
}

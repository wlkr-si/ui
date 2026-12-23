import { createLight, type GlassLight, type GlassShape, type GlassSun } from "./cut-glass-light"

export type GlassState = "waiting" | "lit" | "flat"
export type GlassScene = { shape: GlassShape; sun?: GlassSun; follow?: boolean; onState: (state: GlassState) => void }

const SHARPEST = 2
const MOST_PIXELS = 3.6e6
const resting: GlassSun = [0.55, -0.62]
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

function isNight(canvas: HTMLCanvasElement) {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  if (!probe) return false
  probe.fillStyle = getComputedStyle(canvas).color
  probe.fillRect(0, 0, 1, 1)
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
  return r * 0.299 + g * 0.587 + b * 0.114 < 128
}

function isHeld(element: HTMLElement) {
  for (let each = element.parentElement; each && each !== document.body; each = each.parentElement) if (getComputedStyle(each).overflowX !== "visible") return true
  return false
}

function frame(root: HTMLElement, canvas: HTMLCanvasElement, shape: GlassShape) {
  const page = document.documentElement
  canvas.style.display = "none"
  const box = root.getBoundingClientRect(), below = page.scrollHeight - (box.bottom + window.scrollY), wide = page.clientWidth
  canvas.style.display = ""
  if (!box.width || !box.height) return null
  const density = Math.min(SHARPEST, window.devicePixelRatio || 1), tall = Math.min(box.height, box.width), budget = MOST_PIXELS / density ** 2, sum = box.width + box.height
  const room = (Math.sqrt(sum ** 2 + 4 * (budget - box.width * box.height)) - sum) / 4, spill = clamp(room, tall * 0.35, tall * 0.9)
  const held = isHeld(root), spaces = [held ? spill : box.left, below, held ? spill : wide - box.right, box.top + window.scrollY]
  const sides = spaces.map((space) => ({ size: clamp(space, 0, spill), cut: space < spill }))
  const [left, bottom, right, top] = sides.map(({ size }) => size), width = box.width + left + right, height = box.height + top + bottom
  const sharp = Math.min(density, Math.sqrt(MOST_PIXELS / (width * height))), inPixels = (value: number) => value * sharp
  Object.assign(canvas.style, { left: `${(-left / box.width) * 100}%`, top: `${(-top / box.height) * 100}%`, width: `${(width / box.width) * 100}%`, height: `${(height / box.height) * 100}%` })
  const fades = sides.map(({ size, cut }) => (cut ? 0 : inPixels(size * 0.7)))
  return { width: Math.round(inPixels(width)), height: Math.round(inPixels(height)), scale: inPixels(box.width) / shape.width, left: inPixels(left), top: inPixels(top), fade: [fades[0], fades[1], fades[2], fades[3]] as const }
}

export function lightScene(root: HTMLElement, canvas: HTMLCanvasElement, { shape, sun = resting, follow = true, onState }: GlassScene) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)"), dark = window.matchMedia("(prefers-color-scheme: dark)"), vivid = window.matchMedia("(color-gamut: p3)")
  const base: GlassSun = [sun[0], sun[1]], now = [sun[0], sun[1]], speed = [0, 0]
  let goal = base, light: GlassLight | null = null, request = 0, before = 0, wait = 0, night = false, seen = false, ended = false, started = false, moving = false, hold = 0, size = ""

  const tick = (time: number) => {
    request = 0
    if (!light || ended || !seen) return
    const dt = Math.min(0.032, before ? (time - before) / 1000 : 0.016)
    before = time
    if (moving) {
      for (const axis of [0, 1]) {
        speed[axis] += ((goal[axis] - now[axis]) * 52 - speed[axis] * 14.4) * dt
        now[axis] += speed[axis] * dt
      }
      moving = hold-- > 0 || Math.hypot(goal[0] - now[0], goal[1] - now[1]) > 0.002 || Math.hypot(speed[0], speed[1]) > 0.01
      light.move([now[0], now[1]], night)
      request = requestAnimationFrame(tick)
    } else if (light.settle([now[0], now[1]], night)) request = requestAnimationFrame(tick)
    else before = 0
    if (light.shown) onState("lit")
  }
  const wake = () => { if (!request && light && seen && !ended) request = requestAnimationFrame(tick) }
  const place = () => {
    const next = light && frame(root, canvas, shape)
    if (!light || !next) return
    size = `${root.clientWidth} ${window.devicePixelRatio}`
    if (!light.shape(shape, next)) onState("flat")
    wake()
  }
  const start = async () => {
    started = true
    const space = vivid.matches ? "display-p3" : "srgb", made = await createLight(canvas, { space })
    if (ended) return made?.dispose()
    if (!made) return onState("flat")
    light = made
    night = isNight(canvas)
    place()
    await made.tune(base)
    wake()
  }
  const repaint = () => {
    const next = isNight(canvas)
    if (next === night) return
    night = next
    moving = true
    hold = 8
    wake()
  }
  const point = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !follow || still.matches || !seen) return
    goal = [base[0] + (0.5 - event.clientX / window.innerWidth) * 1.3, Math.min(-0.12, base[1] + (event.clientY / window.innerHeight - 0.5) * 0.8)]
    moving = true
    wake()
  }
  const home = () => {
    if (still.matches || (goal[0] === base[0] && goal[1] === base[1])) return
    goal = base
    moving = true
    wake()
  }
  const lose = (event: Event) => { event.preventDefault(); light = null; onState("flat") }
  const restore = () => { if (!ended) void start() }

  const sight = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    if (seen && !started) void start()
    else wake()
  }, { rootMargin: "200px" })
  const resize = new ResizeObserver(() => {
    if (!light || size === `${root.clientWidth} ${window.devicePixelRatio}`) return
    window.clearTimeout(wait)
    wait = window.setTimeout(place, 140)
  })
  const theme = new MutationObserver(repaint)
  sight.observe(root)
  resize.observe(root)
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] })
  dark.addEventListener("change", repaint)
  window.addEventListener("pointermove", point, { passive: true })
  document.documentElement.addEventListener("pointerleave", home)
  canvas.addEventListener("webglcontextlost", lose)
  canvas.addEventListener("webglcontextrestored", restore)
  return () => {
    ended = true
    cancelAnimationFrame(request)
    window.clearTimeout(wait)
    sight.disconnect()
    resize.disconnect()
    theme.disconnect()
    dark.removeEventListener("change", repaint)
    window.removeEventListener("pointermove", point)
    document.documentElement.removeEventListener("pointerleave", home)
    canvas.removeEventListener("webglcontextlost", lose)
    canvas.removeEventListener("webglcontextrestored", restore)
    light?.dispose()
  }
}

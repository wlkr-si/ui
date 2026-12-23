import type { GlassShape } from "./cut-glass-light"

type Point = readonly [x: number, y: number]
type Blade = { line: readonly Point[]; left?: number; right?: number; weight?: number; widest?: number }

const LETTERS: Record<string, { width: number; blades: readonly Blade[] }> = {
  W: { width: 117, blades: [
    { line: [[0, 101], [27, -1]], left: 0.4, right: 0.6, weight: 1.02 },
    { line: [[37, 0], [56, 82]], left: 0.5, right: 0.5, weight: 0.76, widest: 0.38 },
    { line: [[63, 81], [82, -1]], left: 0.5, right: 0.5, weight: 0.82, widest: 0.6 },
    { line: [[92, 1], [119, 103]], left: 0.6, right: 0.4, weight: 0.98, widest: 0.5 },
  ] },
  L: { width: 47, blades: [
    { line: [[5, 102], [4, -1]], left: 0.58, right: 0.42 },
    { line: [[4, 1], [56, 7]], weight: 0.72, widest: 0.5 },
  ] },
  K: { width: 50, blades: [
    { line: [[4, 100], [5, -2]], left: 0.55, right: 0.45 },
    { line: [[49, 102], [14, 50]], left: 0.4, right: 0.6, weight: 0.84, widest: 0.5 },
    { line: [[15, 51], [56, -1]], left: 0.6, right: 0.4, weight: 0.98, widest: 0.55 },
  ] },
  R: { width: 48, blades: [
    { line: [[5, 101], [4, -1]], left: 0.55, right: 0.45 },
    { line: [[12, 99], [62, 108], [66, 52], [13, 49]], weight: 0.98, widest: 0.52 },
    { line: [[23, 45], [57, -1]], left: 0.6, right: 0.4, weight: 0.94, widest: 0.55 },
  ] },
  ".": { width: 2.78, blades: [{ line: [[-2, 19], [5, -3]], left: 0.5, right: 0.5, weight: 0.66, widest: 0.6 }] },
  S: { width: 48, blades: [{ line: [[46, 88], [16, 120], [-22, 78], [22, 54], [74, 28], [34, -22], [0, 13]], left: 0.5, right: 0.5, weight: 1.06, widest: 0.5 }] },
  I: { width: 10, blades: [{ line: [[4, 101], [6, -1]], left: 0.45, right: 0.55 }] },
}
const WEIGHT = 25
const SPACE = 19

function along(line: readonly Point[], t: number): Point {
  let points = line
  while (points.length > 1) points = points.slice(1).map(([x, y], i): Point => [points[i][0] + (x - points[i][0]) * t, points[i][1] + (y - points[i][1]) * t])
  return points[0]
}

function rim({ line, left = 0.62, right = 0.38, weight = 1, widest = 0.45 }: Blade, shift: number) {
  return (turn: number): Point => {
    const back = turn > 1, t = (1 - Math.cos(Math.PI * (back ? 2 - turn : turn))) / 2, [x, y] = along(line, t), a = along(line, Math.max(0, t - 0.0125)), b = along(line, Math.min(1, t + 0.0125)), length = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u = t < widest ? (t / widest) * 0.5 : 0.5 + ((t - widest) / (1 - widest)) * 0.5, wide = WEIGHT * weight * Math.max(0, Math.sin(Math.PI * u)) ** 0.78 * (back ? -right : left)
    return [shift + x - ((b[1] - a[1]) / length) * wide, -(y + ((b[0] - a[0]) / length) * wide)]
  }
}

function trace(at: (turn: number) => Point, steps: number, digits: number, [x, y]: Point) {
  const write = (point: Point) => `${+(point[0] - x).toFixed(digits)} ${+(point[1] - y).toFixed(digits)}`
  const aim = (turn: number, step: number): Point => { const a = at(turn), b = at(turn + step), length = Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.sign(step); return [(b[0] - a[0]) / length, (b[1] - a[1]) / length] }
  return `M${write(at(0))}` + Array.from({ length: steps * 2 }, (_, i) => {
    const from = i / steps, to = (i + 1) / steps, a = at(from), b = at(to), u = aim(from, 1e-5), v = aim(to, -1e-5), reach = Math.hypot(b[0] - a[0], b[1] - a[1]) / 3
    return `C${write([a[0] + u[0] * reach, a[1] + u[1] * reach])} ${write([b[0] - v[0] * reach, b[1] - v[1] * reach])} ${write(b)}`
  }).join("") + "Z"
}

function letters(text: string): GlassShape {
  let shift = 0
  const rims = [...text].flatMap((letter) => {
    const { width, blades } = LETTERS[letter], start = shift
    shift += width + (letter === "." ? 19 : SPACE)
    return blades.map((blade) => rim(blade, start))
  })
  const points = rims.flatMap((at) => Array.from({ length: 401 }, (_, i) => at(i / 200))), xs = points.map(([x]) => x), ys = points.map(([, y]) => y)
  const corner: Point = [Math.min(...xs), Math.min(...ys)], size = (all: number[]) => +(Math.max(...all) - Math.min(...all)).toFixed(2)
  return { width: size(xs), height: size(ys), paths: rims.map((at) => trace(at, 40, 3, corner)), flat: rims.map((at) => trace(at, 8, 1, corner)).join("") }
}

export const wlkrSymbol = letters("W")
export const wlkrName = letters("WLKR.SI")

import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media, space } from "./tokens.stylex"

export type QrCodeProps = Omit<React.ComponentProps<"svg">, "children" | "viewBox" | "role" | "style"> & {
  /** The text or link to encode. Up to 213 bytes of UTF-8. */
  value: string
  /** Width and height in pixels. */
  size?: number
  /** Light modules left clear around the code. The page is usually margin enough; printed codes want 4. */
  quiet?: number
  /** Read in place of the pattern. Defaults to "QR code for" and the value. */
  label?: string
  /** Where the code sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  /** 160px by default, never wider than its container, and square because the viewBox is. */
  root: {
    display: "block",
    flex: "none",
    inlineSize: `calc(${space[20]} * 2)`,
    maxInlineSize: "100%",
    blockSize: "auto",
    color: color.contentPrimary,
    shapeRendering: "crispEdges",
  },
  size: (size: string) => ({ inlineSize: size }),
  /** Drawn in the text colour, and in the system text colour when forced colours are on. */
  ink: { fill: { default: "currentColor", [media.forcedColors]: "CanvasText" } },
})

/* ---- Encoding: byte mode, error correction level M, versions 1 to 10. ---- */

/** Per version: error correction codewords per block, then [blocks, data codewords] for each group. */
const layouts: readonly (readonly number[])[] = [
  [10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43],
  [16, 4, 27], [18, 4, 31], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44],
]
const alignment: readonly (readonly number[])[] = [
  [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
]

const exp = new Uint8Array(512)
const log = new Uint8Array(256)
for (let i = 0, x = 1; i < 255; i++) {
  exp[i] = x
  log[x] = i
  x <<= 1
  if (x & 256) x ^= 285
}
for (let i = 255; i < 512; i++) exp[i] = exp[i - 255]
const multiply = (a: number, b: number) => (a && b ? exp[log[a] + log[b]] : 0)

function correction(data: number[], length: number) {
  let generator = [1]
  for (let i = 0; i < length; i++) {
    const next = new Array<number>(generator.length + 1).fill(0)
    generator.forEach((term, j) => {
      next[j] ^= term
      next[j + 1] ^= multiply(term, exp[i])
    })
    generator = next
  }
  const remainder = new Array<number>(length).fill(0)
  for (const byte of data) {
    const factor = byte ^ (remainder.shift() as number)
    remainder.push(0)
    for (let j = 0; j < length; j++) remainder[j] ^= multiply(generator[j + 1], factor)
  }
  return remainder
}

function dataCapacity(version: number) {
  const layout = layouts[version - 1]
  let total = 0
  for (let i = 1; i < layout.length; i += 2) total += layout[i] * layout[i + 1]
  return total
}

function codewords(bytes: Uint8Array, version: number) {
  const capacity = dataCapacity(version)
  const bits: number[] = []
  const push = (value: number, length: number) => { for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1) }
  push(4, 4)
  push(bytes.length, version < 10 ? 8 : 16)
  bytes.forEach(byte => push(byte, 8))
  push(0, Math.min(4, capacity * 8 - bits.length))
  while (bits.length % 8) bits.push(0)
  const data: number[] = []
  for (let i = 0; i < bits.length; i += 8) data.push(Number.parseInt(bits.slice(i, i + 8).join(""), 2))
  for (let pad = 236; data.length < capacity; pad ^= 253) data.push(pad)

  const [ecLength, ...groups] = layouts[version - 1]
  const blocks: number[][] = []
  const checks: number[][] = []
  let offset = 0
  for (let g = 0; g < groups.length; g += 2) {
    for (let b = 0; b < groups[g]; b++) {
      const block = data.slice(offset, offset + groups[g + 1])
      offset += groups[g + 1]
      blocks.push(block)
      checks.push(correction(block, ecLength))
    }
  }
  const out: number[] = []
  const longest = Math.max(...blocks.map(block => block.length))
  for (let i = 0; i < longest; i++) for (const block of blocks) if (i < block.length) out.push(block[i])
  for (let i = 0; i < ecLength; i++) for (const check of checks) out.push(check[i])
  return out
}

const masks: readonly ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  x => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
]

function penalty(grid: boolean[][]) {
  const size = grid.length
  let score = 0
  let dark = 0
  const lines: string[] = []
  for (let i = 0; i < size; i++) {
    let row = ""
    let column = ""
    for (let j = 0; j < size; j++) {
      row += grid[i][j] ? "1" : "0"
      column += grid[j][i] ? "1" : "0"
      if (grid[i][j]) dark++
    }
    lines.push(row, column)
  }
  for (const line of lines) {
    for (const run of line.match(/0{5,}|1{5,}/g) ?? []) score += run.length - 2
    for (let at = line.indexOf("10111010000"); at >= 0; at = line.indexOf("10111010000", at + 1)) score += 40
    for (let at = line.indexOf("00001011101"); at >= 0; at = line.indexOf("00001011101", at + 1)) score += 40
  }
  for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) {
    const cell = grid[y][x]
    if (cell === grid[y][x + 1] && cell === grid[y + 1][x] && cell === grid[y + 1][x + 1]) score += 3
  }
  return score + Math.floor(Math.abs((dark * 20) / (size * size) - 10)) * 10
}

/** The modules of a QR code for the value, row by row, true for dark. Null when the value is too long. */
export function qrModules(value: string): boolean[][] | null {
  const bytes = new TextEncoder().encode(value)
  let version = 1
  while (version <= 10 && dataCapacity(version) * 8 < 4 + (version < 10 ? 8 : 16) + bytes.length * 8) version++
  if (version > 10) return null

  const size = 17 + version * 4
  const grid = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const fixed = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const set = (x: number, y: number, dark: boolean) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    grid[y][x] = dark
    fixed[y][x] = true
  }

  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0)
    set(i, 6, i % 2 === 0)
  }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const ring = Math.max(Math.abs(dx), Math.abs(dy))
      set(cx + dx, cy + dy, ring !== 2 && ring !== 4)
    }
  }
  const centres = alignment[version - 1]
  centres.forEach((cy, i) => centres.forEach((cx, j) => {
    const last = centres.length - 1
    if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
  }))

  const format = (mask: number) => {
    let remainder = mask
    for (let i = 0; i < 10; i++) remainder = (remainder << 1) ^ ((remainder >>> 9) * 1335)
    const bits = ((mask << 10) | remainder) ^ 21522
    const bit = (i: number) => ((bits >>> i) & 1) === 1
    for (let i = 0; i <= 5; i++) set(8, i, bit(i))
    set(8, 7, bit(6))
    set(8, 8, bit(7))
    set(7, 8, bit(8))
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i))
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i))
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i))
    set(8, size - 8, true)
  }
  format(0)
  if (version >= 7) {
    let remainder = version
    for (let i = 0; i < 12; i++) remainder = (remainder << 1) ^ ((remainder >>> 11) * 7973)
    const bits = (version << 12) | remainder
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      set(a, b, dark)
      set(b, a, dark)
    }
  }

  const stream = codewords(bytes, version)
  let index = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let step = 0; step < size; step++) for (let j = 0; j < 2; j++) {
      const x = right - j
      const y = ((right + 1) & 2) === 0 ? size - 1 - step : step
      if (fixed[y][x] || index >= stream.length * 8) continue
      grid[y][x] = ((stream[index >>> 3] >>> (7 - (index & 7))) & 1) === 1
      index++
    }
  }

  let best = 0
  let lowest = Infinity
  const apply = (mask: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && masks[mask](x, y)) grid[y][x] = !grid[y][x]
  }
  for (let mask = 0; mask < 8; mask++) {
    apply(mask)
    format(mask)
    const score = penalty(grid)
    if (score < lowest) {
      lowest = score
      best = mask
    }
    apply(mask)
  }
  apply(best)
  format(best)
  return grid
}

/** A QR code drawn in the page's ink. Runs of dark modules are joined, so the code is one crisp shape at any size. */
export function QrCode({ value, size, quiet = 0, label, className, xstyle, ...props }: QrCodeProps) {
  const grid = qrModules(value)
  const count = grid ? grid.length : 21
  let path = ""
  grid?.forEach((row, y) => {
    for (let x = 0; x < count; x++) {
      if (!row[x]) continue
      let end = x
      while (end + 1 < count && row[end + 1]) end++
      path += `M${x + quiet} ${y + quiet}h${end - x + 1}v1h-${end - x + 1}z`
      x = end
    }
  })
  const sx = stylex.props(styles.root, size ? styles.size(`${size}px`) : null, xstyle)
  return (
    <svg
      {...props}
      role="img"
      aria-label={label ?? (grid ? `QR code for ${value}` : "QR code unavailable: the value is too long")}
      viewBox={`0 0 ${count + quiet * 2} ${count + quiet * 2}`}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
    >
      <path {...stylex.props(styles.ink)} d={path} />
    </svg>
  )
}

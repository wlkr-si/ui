#!/usr/bin/env node
import { spawn } from "node:child_process"
import { existsSync } from "node:fs"
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { createServer } from "node:http"
import { homedir, tmpdir } from "node:os"
import { basename, join } from "node:path"
import { deflateSync } from "node:zlib"
import ts from "typescript"

const HELP = `Usage: node scripts/glass.mjs --out <file.png> [options]

Draws cut glass with the same light as the CutGlass component, as a 16-bit PNG.

  --out <file>       Where to write the PNG
  --shape <name>     symbol (default), name, or the path of an SVG file
  --theme <theme>    night (default) or day
  --width <px>       Default 3456
  --height <px>      Default 2234
  --size <share>     Width of the glass as a share of the picture. Default 0.36
  --x, --y <share>   Move the glass from the centre. Default 0
  --sun <x,y>        Where the light travels. Default 0.55,-0.62
  --rays <count>     Light passes. Default 320
  --views <count>    Smoothing passes. Default 96
  --srgb             Write sRGB instead of Display P3
  --browser <path>   Chromium or Chrome to draw with. Found by itself when left out
  --json             Print the result as JSON
  --help             Show this help

The browser runs hidden with a throwaway profile.
Exit codes: 0 success, 1 the drawing failed, 2 wrong options, 3 no browser found.
`

class Refusal extends Error {
  constructor(code, exit, message) { super(message); this.code = code; this.exit = exit }
}

function options(args) {
  const flags = new Set(["srgb", "json", "help"]), known = { out: "", shape: "symbol", theme: "night", width: "3456", height: "2234", size: "0.36", x: "0", y: "0", sun: "0.55,-0.62", rays: "320", views: "96", browser: "" }, found = {}
  for (let index = 0; index < args.length; index++) {
    const name = args[index].replace(/^--/, "")
    if (flags.has(name)) found[name] = true
    else if (name in known && args[index].startsWith("--") && args[index + 1] !== undefined) found[name] = args[++index]
    else throw new Refusal("usage", 2, `Unknown or incomplete option ${args[index]}. Run with --help.`)
  }
  if (found.help) return { help: true }
  const all = { ...known, ...found }, number = (name, low, high) => {
    const value = Number(all[name])
    if (!Number.isFinite(value) || value < low || value > high) throw new Refusal("usage", 2, `--${name} must be a number from ${low} to ${high}.`)
    return value
  }
  if (!all.out) throw new Refusal("usage", 2, "Add --out with the file to write.")
  if (!["night", "day"].includes(all.theme)) throw new Refusal("usage", 2, "--theme must be night or day.")
  const sun = all.sun.split(",").map(Number)
  if (sun.length !== 2 || sun.some((value) => !Number.isFinite(value))) throw new Refusal("usage", 2, "--sun must be two numbers, such as 0.55,-0.62.")
  return { ...all, sun, width: Math.round(number("width", 16, 8192)), height: Math.round(number("height", 16, 8192)), size: number("size", 0.01, 2), x: number("x", -1, 1), y: number("y", -1, 1), rays: Math.round(number("rays", 1, 5000)), views: Math.round(number("views", 1, 1000)) }
}

async function findBrowser(path) {
  const home = homedir(), caches = [join(home, "Library/Caches/ms-playwright"), join(home, ".cache/ms-playwright")], tries = [path]
  if (!path) {
    for (const cache of caches) for (const folder of (await readdir(cache).catch(() => [])).filter((name) => /^chromium-\d+$/.test(name)).sort().reverse()) {
      tries.push(join(cache, folder, "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"), join(cache, folder, "chrome-mac/Chromium.app/Contents/MacOS/Chromium"), join(cache, folder, "chrome-linux64/chrome"), join(cache, folder, "chrome-linux/chrome"))
    }
    tries.push("/usr/bin/chromium", "/usr/bin/google-chrome-stable", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
  }
  const found = tries.find((each) => each && existsSync(each))
  if (!found) throw new Refusal("no-browser", 3, "No Chromium found. Pass one with --browser.")
  return found
}

async function readShape(name) {
  if (name === "symbol" || name === "name") {
    const { wlkrName, wlkrSymbol } = await import("../registry/wlkr/cut-glass-shapes.ts")
    return name === "name" ? wlkrName : wlkrSymbol
  }
  const svg = await readFile(name, "utf8").catch(() => { throw new Refusal("not-found", 2, `Cannot read ${name}. --shape takes symbol, name or an SVG file.`) })
  const box = svg.match(/viewBox="([^"]+)"/)?.[1].trim().split(/[\s,]+/).map(Number), paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((match) => match[1])
  if (box?.length !== 4 || !paths.length) throw new Refusal("bad-svg", 2, "The SVG needs a viewBox and at least one path.")
  return { x: box[0], y: box[1], width: box[2], height: box[3], paths }
}

const table = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = (data) => { let c = 0xffffffff; for (const byte of data) c = table[(c ^ byte) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
function chunk(name, data) {
  const out = Buffer.alloc(data.length + 12)
  out.writeUInt32BE(data.length, 0)
  out.write(name, 4, "latin1")
  data.copy(out, 8)
  out.writeUInt32BE(crc(out.subarray(4, data.length + 8)), data.length + 8)
  return out
}

function noise(x, y) {
  const n = 52.9829189 * ((0.06711056 * x + 0.00583715 * y) % 1)
  return n - Math.floor(n) - 0.5
}

async function encode(light, width, height, wide, night) {
  const rows = Buffer.alloc(height * (width * 6 + 1)), floor = night ? 1 / 255 : 0
  for (let y = 0; y < height; y++) {
    const from = (height - 1 - y) * width * 4, to = y * (width * 6 + 1)
    for (let x = 0; x < width; x++) for (let k = 0; k < 3; k++) {
      const v = Math.min(1, Math.max(0, light[from + x * 4 + k])), s = Math.max(floor, v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
      rows.writeUInt16BE(Math.min(65535, Math.max(0, Math.round(s * 65535 + (s > floor && s < 1 ? noise(x, y) * 96 : 0)))), to + 1 + x * 6 + k * 2)
    }
  }
  const head = Buffer.alloc(13), profile = wide && (await readFile("/System/Library/ColorSync/Profiles/Display P3.icc").catch(() => null))
  head.writeUInt32BE(width, 0)
  head.writeUInt32BE(height, 4)
  head.set([16, 2, 0, 0, 0], 8)
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", head),
    chunk("cICP", Buffer.from([wide ? 12 : 1, 13, 0, 1])),
    ...(profile ? [chunk("iCCP", Buffer.concat([Buffer.from("Display P3\0\0", "latin1"), deflateSync(profile)]))] : wide ? [] : [chunk("sRGB", Buffer.from([0]))]),
    chunk("IDAT", deflateSync(rows, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ])
}

async function draw(job, shape, browser) {
  const engine = ts.transpileModule(await readFile(new URL("../registry/wlkr/cut-glass-light.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  const { width, height, size, x, y, sun, rays, views, theme, srgb } = job, scale = (width * size) / shape.width
  const task = { shape, sun, rays, views, night: theme === "night", space: srgb ? "srgb" : "display-p3", place: { width, height, scale, left: (width - shape.width * scale) / 2 + x * width - (shape.x ?? 0) * scale, top: (height - shape.height * scale) / 2 + y * height - (shape.y ?? 0) * scale } }
  const page = `<!doctype html><script type="module">
import { createLight } from "/light.js"
const { shape, place, sun, night, space, rays, views } = ${JSON.stringify(task).replaceAll("<", "\\u003c")}
try {
  const light = await createLight(new OffscreenCanvas(1, 1), { exact: true, space, rays, views })
  if (!light) throw new Error("This browser cannot draw the light: it needs WebGL 2 with float colour buffers.")
  if (!light.shape(shape, place)) throw new Error("The shape has no outline.")
  for (let left = true, count = 0; left; count++) { left = light.settle(sun, night); if (count % 4 === 3) { light.read(0, 1); await new Promise((done) => setTimeout(done)) } }
  await fetch("/done", { method: "POST", body: light.read(0, place.height) })
} catch (error) { await fetch("/failed", { method: "POST", body: String(error?.message ?? error) }) }
</script>`
  const profile = await mkdtemp(join(tmpdir(), "wlkr-glass-"))
  let child, server
  try {
    return await new Promise((resolve, reject) => {
      const limit = setTimeout(() => reject(new Refusal("timeout", 1, "The drawing took longer than ten minutes.")), 600000)
      server = createServer(async (request, response) => {
        if (request.method === "GET") return response.writeHead(200, { "content-type": request.url === "/light.js" ? "text/javascript" : "text/html" }).end(request.url === "/light.js" ? engine : page)
        const parts = []
        for await (const part of request) parts.push(part)
        response.end()
        clearTimeout(limit)
        const body = Buffer.concat(parts)
        if (request.url === "/done") resolve(new Float32Array(body.buffer.slice(body.byteOffset, body.byteOffset + body.length)))
        else reject(new Refusal("drawing", 1, body.toString()))
      }).listen(0, "127.0.0.1", () => {
        child = spawn(browser, ["--headless=new", `--user-data-dir=${profile}`, "--no-first-run", "--disable-extensions", "--ignore-gpu-blocklist", "--enable-gpu", ...(process.platform === "darwin" ? ["--use-angle=metal"] : ["--use-gl=angle", "--use-angle=gl-egl"]), `http://127.0.0.1:${server.address().port}/`], { stdio: "ignore" })
        child.on("error", (error) => reject(new Refusal("browser", 3, error.message)))
      })
    })
  } finally {
    if (child && child.exitCode === null) { const gone = new Promise((done) => child.once("exit", done)); child.kill(); await gone }
    server?.closeAllConnections()
    server?.close()
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  }
}

try {
  const job = options(process.argv.slice(2))
  if (job.help) process.stdout.write(HELP)
  else {
    const began = performance.now(), shape = await readShape(job.shape), browser = await findBrowser(job.browser)
    const png = await encode(await draw(job, shape, browser), job.width, job.height, !job.srgb, job.theme === "night")
    await writeFile(job.out, png)
    const result = { out: job.out, shape: job.shape.endsWith(".svg") ? basename(job.shape) : job.shape, theme: job.theme, width: job.width, height: job.height, colour: job.srgb ? "sRGB" : "Display P3", bytes: png.length, seconds: +((performance.now() - began) / 1000).toFixed(1) }
    process.stdout.write(job.json ? JSON.stringify(result) + "\n" : `${result.out}: ${result.width} × ${result.height}, ${result.colour}, ${result.seconds} s\n`)
  }
} catch (error) {
  const code = error.code ?? "failed"
  process.stderr.write(process.argv.includes("--json") ? JSON.stringify({ error: { code, message: error.message } }) + "\n" : `${error.message}\n`)
  process.exitCode = error.exit ?? 1
}

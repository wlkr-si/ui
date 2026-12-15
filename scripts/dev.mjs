// Runs `next dev` and keeps StyleX's CSS current. Turbopack reruns PostCSS only when a CSS file's content changes,
// so when a component changes this bumps the revision comment in app/stylex.css, and puts it back to 0 on exit.
import { spawn } from "node:child_process"
import { readFileSync, watch, writeFileSync } from "node:fs"

const target = "app/stylex.css"
const write = rev => writeFileSync(target, readFileSync(target, "utf8").replace(/rev \d+/, `rev ${rev}`))
let rev = 0
let timer
const bump = () => { clearTimeout(timer); timer = setTimeout(() => write(++rev), 120) }
for (const dir of ["registry", "components", "app", "lib"]) {
  watch(dir, { recursive: true }, (_, name) => { if (name && /\.(ts|tsx)$/.test(name)) bump() })
}

const next = spawn("next", ["dev", "--turbopack", ...process.argv.slice(2)], { stdio: "inherit" })
const stop = signal => { write(0); next.kill(signal) }
process.on("SIGINT", () => stop("SIGINT"))
process.on("SIGTERM", () => stop("SIGTERM"))
next.on("exit", code => { write(0); process.exit(code ?? 0) })

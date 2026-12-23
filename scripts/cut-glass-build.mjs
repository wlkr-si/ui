import { readFile, writeFile } from "node:fs/promises"
import ts from "typescript"
import { motion } from "../lib/tokens.ts"

const token = name => motion.find(each => each.name === name).value
const options = { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, removeComments: true }
const parts = await Promise.all(["light", "shapes", "scene"].map(async name => {
  const source = await readFile(`registry/wlkr/cut-glass-${name}.ts`, "utf8")
  return ts.transpileModule(source, { compilerOptions: options }).outputText.replace(/^import .*\n/gm, "").replace(/^export (?=(async function|function|const|let) )/gm, "")
}))

const css = `:host{position:relative;display:block}:host([hidden]){display:none}
svg,canvas{position:absolute;transition:opacity ${token("duration-slower")} ${token("ease-out")}}
svg{inset:0;width:100%;height:100%;overflow:visible;fill:var(--wlkr-fill-secondary,color-mix(in srgb,currentColor 12%,transparent))}
canvas{max-width:none;color:var(--wlkr-surface-page,Canvas);opacity:0;pointer-events:none}
:host([data-glass=lit]) svg{opacity:0}:host([data-glass=lit]) canvas{opacity:1}
:host([data-glass=flat]) svg{fill:var(--wlkr-content-primary,currentColor)}
@media (prefers-reduced-motion:reduce){svg,canvas{transition:none}}`

const element = `const sheet = new CSSStyleSheet()
sheet.replaceSync(${JSON.stringify(css)})
const built = { name: wlkrName, symbol: wlkrSymbol }

function drawn(svg) {
  const { x, y, width, height } = svg.viewBox.baseVal, paths = [...svg.querySelectorAll("path")].map((path) => path.getAttribute("d")).filter(Boolean)
  return width && height && paths.length ? { x, y, width, height, paths } : null
}

class WlkrGlass extends HTMLElement {
  connectedCallback() {
    const own = this.querySelector("svg"), shape = (own && drawn(own)) || built[this.getAttribute("shape") || "name"]
    if (!shape) return
    const root = this.shadowRoot || this.attachShadow({ mode: "open" }), label = this.getAttribute("label"), sun = this.getAttribute("sun")?.split(",").map(Number)
    root.adoptedStyleSheets = [sheet]
    root.innerHTML = \`<svg viewBox="\${[shape.x ?? 0, shape.y ?? 0, shape.width, shape.height].join(" ")}" aria-hidden="true"></svg><canvas aria-hidden="true"></canvas>\`
    for (const d of shape.flat ? [shape.flat] : shape.paths) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
      path.setAttribute("d", d)
      root.firstChild.append(path)
    }
    this.style.aspectRatio ||= \`\${shape.width} / \${shape.height}\`
    if (label) { this.role = "img"; this.ariaLabel = label } else this.ariaHidden = "true"
    this.dataset.glass = "waiting"
    this.stop = lightScene(this, root.querySelector("canvas"), { shape, sun: sun?.length === 2 && sun.every(Number.isFinite) ? sun : undefined, follow: this.getAttribute("follow") !== "false", onState: (state) => { this.dataset.glass = state } })
  }
  disconnectedCallback() { this.stop?.(); this.stop = undefined }
}

if (!customElements.get("wlkr-glass")) customElements.define("wlkr-glass", WlkrGlass)
export { createLight, lightScene, wlkrName, wlkrSymbol }
`

await writeFile("public/cut-glass.js", [...parts, element].join("\n"))

import { readFile, writeFile } from "node:fs/promises"

const source = await readFile("registry/wlkr/site-footer.tsx", "utf8")
const read = name => {
  const value = source.match(new RegExp(`^  ${name}: "([^"]+)",$`, "m"))?.[1]
  if (!value) throw new Error(`site-footer.tsx has no wordmark ${name}`)
  return value
}

const css = `:host{display:block;color:var(--wlkr-content-primary,currentColor)}
footer{display:grid;justify-items:center;gap:8px;box-sizing:border-box;padding:${read("above")} 24px ${read("below")};text-align:center}
.home{position:relative;display:block;color:inherit;border-radius:4px;transition:transform 120ms cubic-bezier(.23,1,.32,1)}
.home:focus-visible{outline:2px solid currentColor;outline-offset:${read("ring")}}
.home::before{content:"";position:absolute;inset:${read("reach")}}
svg{display:block;width:${read("mark")};height:auto;overflow:visible;clip-path:${read("shown")}}
.dot{transform-box:fill-box;transform-origin:center;transition:transform 460ms cubic-bezier(.23,1,.32,1),fill 460ms cubic-bezier(.23,1,.32,1)}
p{margin:0;font-size:12px;line-height:1.5;white-space:nowrap}
p span,p a{color:var(--wlkr-content-secondary,color-mix(in srgb,currentColor 65%,transparent))}
p a{position:relative;text-decoration:none;border-radius:2px;transition:color 120ms cubic-bezier(.23,1,.32,1)}
p a::before{content:"";position:absolute;inset:${read("linkReach")}}
p a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media (hover:hover) and (pointer:fine){.home:hover .dot{fill:var(--wlkr-brand,#33f282)}p a:hover{color:inherit}}
@media (prefers-reduced-motion:no-preference){.home:active{transform:scale(.97)}svg{transition:clip-path ${read("reveal")} cubic-bezier(.5,0,.2,1)}.waiting{clip-path:${read("hidden")};transition:none}}
@media (prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine){.home:hover .dot{transform:${read("turn")}}}`

const body = `const sheet = new CSSStyleSheet()
sheet.replaceSync(${JSON.stringify(css)})
const mark = ${JSON.stringify(`<svg viewBox="${read("viewBox")}" fill="currentColor" aria-hidden="true" focusable="false"><path d="${read("letters")}"/><path class="dot" d="${read("dot")}"/></svg>`)}

const fold = new CSSStyleSheet()
fold.replaceSync(":where(:has(+ wlkr-footer)){min-height:100svh}")
document.adoptedStyleSheets.push(fold)

class WlkrFooter extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return
    const root = this.attachShadow({ mode: "open" })
    root.adoptedStyleSheets = [sheet]
    root.innerHTML = \`<footer><a class="home" href="https://wlkr.si" aria-label="WLKR.SI">\${mark}</a><p><span>©\${new Date().getFullYear()} WLKR.SI ·</span> <a class="github">GitHub</a> <span>·</span> <a href="https://x.com/wlkrsi">X</a></p></footer>\`
    root.querySelector(".github").href = this.getAttribute("github") || "https://github.com/wlkr-si"
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const svg = root.querySelector("svg")
    let first = true
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        svg.classList.remove("waiting")
        observer.disconnect()
      } else if (first) svg.classList.add("waiting")
      first = false
    }, { threshold: 0.6 })
    observer.observe(svg.parentElement)
  }
}

if (!customElements.get("wlkr-footer")) customElements.define("wlkr-footer", WlkrFooter)
`

await writeFile("public/site-footer.js", body)

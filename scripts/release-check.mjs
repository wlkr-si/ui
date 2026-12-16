import { execFileSync, spawnSync } from "node:child_process"
import { access, readdir, readFile, rm } from "node:fs/promises"
import { chartTabs } from "../lib/charts.ts"

function requireClean() {
  const status = execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" })
  if (status.trim()) throw new Error("Release requires committed source and registry outputs. Commit or preserve outstanding changes before retrying.")
}
function run(...args) {
  const result = spawnSync("pnpm", args, { stdio: "inherit" })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

requireClean()
const revision = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim()
// Build from nothing. On 2026-12-16 a release built in a checkout that had earlier builds and a running dev server
// shipped a stale site stylesheet, though every checked file matched. A running dev server's own folder is left alone.
for (const entry of await readdir(".next").catch(() => [])) if (entry !== "dev") await rm(`.next/${entry}`, { recursive: true, force: true })
await rm("out", { recursive: true, force: true })
run("build")
run("lint")
run("typecheck")
// Registry generation must reproduce the committed static artifacts exactly.
requireClean()
const catalog = JSON.parse(await readFile("out/registry.json", "utf8"))
const pages = (await readdir("registry/meta")).filter(file => file.endsWith(".ts")).map(file => file.slice(0, -3))
for (const path of ["out/build-info.json", "out/llms.txt", "out/index.html", "out/animation.html", "out/pixels.html", "out/contrast.html", "out/opengraph-image", "out/pixels/opengraph-image", "out/contrast/opengraph-image", "out/404.html", "out/registry.json", "out/r/registry.json", "out/components.html", "out/installation.html", "out/sitemap.xml", ...catalog.items.map(item => `out/r/${item.name}.json`), ...pages.flatMap(slug => [`out/components/${slug}.html`, `out/og/${slug}.png`])]) await access(path)
await access("out/blocks.html")
await access("out/og/blocks.png")
// The site's pages: Docs, Blocks, Charts (one page per tab), Typeset and Create.
for (const path of ["docs", "docs/changelog", "docs/agents", "system", "charts", ...chartTabs.map(tab => `charts/${tab.id}`), "typeset", "create", "create/preview"]) await access(`out/${path}.html`)
// Blocks live in registry/templates and keep the registry category "templates"; their pages are /blocks/<kind>.
const templates = (await readdir("registry/templates", { withFileTypes: true })).filter(entry => entry.isDirectory()).map(entry => entry.name)
const [sitemap, llms] = await Promise.all(["out/sitemap.xml", "out/llms.txt"].map(path => readFile(path, "utf8")))
for (const slug of templates) {
  const item = catalog.items.find(item => item.name === slug)
  if (item?.type !== "registry:block" || !item.files.some(file => file.type === "registry:page" && file.target)) {
    throw new Error(`Block "${slug}" needs a registry block with a page target.`)
  }
  const { kind } = (await import(`../registry/templates/${slug}/meta.ts`)).meta
  if (!sitemap.includes(`/blocks/${kind}</loc>`) || !llms.includes(`](/blocks/${kind}#${slug})`)) {
    throw new Error(`Block "${slug}" is missing from sitemap.xml or llms.txt.`)
  }
  for (const path of [`out/blocks/${kind}.html`, `out/blocks/${slug}/preview.html`, `out/og/blocks-${kind}.png`]) await access(path)
}
console.log(`Static release verified from ${revision}.`)

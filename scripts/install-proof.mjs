import { spawn } from "node:child_process"
import { access, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { stylexNextBabel, stylexNextCss, stylexNextPostcss } from "../lib/code-samples.ts"

const root = fileURLToPath(new URL("..", import.meta.url))
const registryDir = join(root, "public/r")
const wlkrOrigin = "https://ui.wlkr.si"
const [slug, ...extra] = process.argv.slice(2)

if (!slug || slug === "--help" || extra.length || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.log("Usage: pnpm install:proof <registry-item>")
  process.exitCode = slug === "--help" ? 0 : 1
} else {
  await prove(slug)
}

async function prove(name) {
  let scratch
  let origin
  let child
  let interrupted
  const requested = new Set()
  const readItem = async item => JSON.parse(await readFile(join(registryDir, `${item}.json`), "utf8"))
  const server = createServer(async (request, response) => {
    const match = request.url?.match(/^\/r\/([a-z0-9-]+)\.json$/)
    if (!match) { response.writeHead(404).end(); return }
    try {
      const [, itemName] = match
      const item = await readItem(itemName)
      requested.add(itemName)
      if (item.registryDependencies) {
        item.registryDependencies = item.registryDependencies.map(dependency =>
          dependency.startsWith(`${wlkrOrigin}/r/`) ? origin + dependency.slice(wlkrOrigin.length) : dependency)
      }
      response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(item))
    } catch {
      response.writeHead(404).end()
    }
  })

  const signals = { SIGINT: 130, SIGTERM: 143, SIGHUP: 129 }
  const handlers = Object.keys(signals).map(signal => [signal, () => {
    interrupted ??= signal
    // pnpm can spawn a scaffold, package manager or build process. Stop the whole group before cleanup.
    if (child?.pid) {
      try { process.kill(process.platform === "win32" ? child.pid : -child.pid, signal) } catch (error) {
        if (error.code !== "ESRCH") throw error
      }
    }
  }])
  for (const [signal, handler] of handlers) process.on(signal, handler)

  function run(cwd, ...args) {
    if (interrupted) throw new Error(`Interrupted by ${interrupted}.`)
    return new Promise((resolve, reject) => {
      child = spawn("pnpm", args, {
        cwd,
        env: { ...process.env, CI: "1", NEXT_TELEMETRY_DISABLED: "1" },
        detached: process.platform !== "win32",
        stdio: ["ignore", "inherit", "inherit"],
      })
      child.once("error", reject)
      child.once("close", (code, signal) => {
        child = undefined
        if (code === 0 && !interrupted) resolve()
        else reject(new Error(`pnpm ${args.join(" ")} stopped (${interrupted ?? signal ?? code}).`))
      })
    })
  }

  try {
    await run(root, "registry:build")
    const catalog = await readItem("registry")
    if (!catalog.items.some(item => item.name === name)) throw new Error(`No registry item named "${name}".`)
    const item = await readItem(name)

    scratch = await mkdtemp(join(tmpdir(), "wlkr-install-proof-"))
    const project = join(scratch, "consumer")
    const { dependencies: { next } } = JSON.parse(await readFile(join(root, "package.json"), "utf8"))
    await run(scratch, "dlx", `create-next-app@${next}`, "consumer", "--ts", "--tailwind", "--app", "--empty",
      "--no-src-dir", "--no-eslint", "--no-agents-md", "--no-agent-feedback", "--disable-git", "--yes")
    // Build the consumer without create-next-app's network font fetch.
    await writeFile(join(project, "app/layout.tsx"), `import type { ReactNode } from "react"
import "./globals.css"

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
`)
    await run(root, "exec", "shadcn", "init", "--cwd", project, "--base", "radix", "--preset", "nova", "--yes")

    await new Promise((resolve, reject) => {
      server.once("error", reject)
      server.listen(0, "127.0.0.1", resolve)
    })
    origin = `http://127.0.0.1:${server.address().port}`
    await run(root, "exec", "shadcn", "add", "--cwd", project, "--yes", `${origin}/r/${name}.json`)
    if (!requested.has(name)) throw new Error("shadcn did not read the local registry item.")
    console.log(`Installed from the local build: ${[...requested].join(", ")}.`)

    // Set up the StyleX compiler exactly as the installation page tells people to, from the same samples.
    await run(project, "add", "-D", "@stylexjs/babel-plugin", "@stylexjs/postcss-plugin", "@babel/plugin-syntax-typescript@7")
    await writeFile(join(project, "babel.config.json"), stylexNextBabel + "\n")
    await writeFile(join(project, "postcss.config.mjs"), stylexNextPostcss + "\n")
    await writeFile(join(project, "app/stylex.css"), stylexNextCss + "\n")
    const layout = join(project, "app/layout.tsx")
    await writeFile(layout, (await readFile(layout, "utf8")).replace('import "./globals.css"', 'import "./globals.css"\nimport "./stylex.css"'))

    const pages = item.files?.filter(file => file.type === "registry:page") ?? []
    const component = item.files?.find(file => file.type === "registry:component" && file.target?.endsWith(".tsx"))
    if (!pages.length && component) {
      // Pull the installed entry into a real Next.js route, so the bundler resolves its dependencies.
      const route = join(project, "app/registry-proof")
      await mkdir(route)
      const modulePath = `@/${component.target.replace(/\.tsx$/, "")}`
      await writeFile(join(route, "page.tsx"), `"use client"

import * as item from ${JSON.stringify(modulePath)}

export default function RegistryProof() {
  return <main>{Object.keys(item).join(", ")}</main>
}
`)
    }
    for (const file of item.files ?? []) {
      if (file.target) await access(join(project, file.target.replace(/^~\//, "")))
    }
    await run(project, "build")
    const cssDir = join(project, ".next/static/chunks")
    const css = (await Promise.all((await readdir(cssDir)).filter(file => file.endsWith(".css")).map(file => readFile(join(cssDir, file), "utf8")))).join("\n")
    if (!/\.x[a-z0-9]+:not\(#\\#\)/.test(css)) throw new Error("The consumer's CSS has no StyleX rules; the compiler did not run.")
    for (const { target } of pages) {
      await access(join(project, ".next/server", target.replace(/\.tsx$/, ".js")))
    }
    if (interrupted) throw new Error(`Interrupted by ${interrupted}.`)
    console.log(`PASS ${name} installed and built in a fresh Next.js and shadcn project.`)
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}`)
    process.exitCode = interrupted ? signals[interrupted] : 1
  } finally {
    server.close()
    try {
      if (scratch && !process.env.WLKR_KEEP_PROOF) await rm(scratch, { recursive: true, force: true })
      else if (scratch) console.log(`Kept the consumer at ${scratch}.`)
    } finally {
      for (const [signal, handler] of handlers) process.off(signal, handler)
    }
  }
}

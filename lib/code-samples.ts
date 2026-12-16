export function getPrototypeCode(duration = 8, morph = true) {
  return `import { PixelObject } from "@/components/wlkr/pixel-object"

export function ProjectPreview() {
  return (
    <PixelObject
      size={160}
      dotShape="circle"
      dotSize={3}
      gap={3}
      pattern="wave"
      flickerAmount={0.65}
      rotationSpeed={0.2}${morph ? `
      morph={{
        shapes: ["sphere", "cube", "torus"],
        duration: ${duration},
      }}` : ""}
      label="An object, taking shape"
    />
  )
}`
}
export const prototypeCode = getPrototypeCode()

export const registryConfig = `{
  "registries": {
    "@wlkr": "https://ui.wlkr.si/r/{name}.json"
  }
}`

/** StyleX setup for a Next.js app (Turbopack picks up the Babel config on its own). */
export const stylexNextInstall = "pnpm add @stylexjs/stylex && pnpm add -D @stylexjs/babel-plugin @stylexjs/postcss-plugin @babel/plugin-syntax-typescript@7"

export const stylexNextBabel = `{
  "parserOpts": { "plugins": ["typescript", "jsx"] },
  "plugins": [
    ["@babel/plugin-syntax-typescript", { "isTSX": true }],
    ["@stylexjs/babel-plugin", {
      "runtimeInjection": false,
      "unstable_moduleResolution": { "type": "commonJS", "rootDir": "." }
    }]
  ]
}`

export const stylexNextPostcss = `// Keep any plugins the app already lists here, with StyleX last.
export default {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    },
  },
}`

export const stylexNextCss = `/* app/stylex.css, imported once from app/layout.tsx */
@stylex;`

/** StyleX setup for Astro or any Vite app. */
export const stylexAstroInstall = "pnpm add @stylexjs/stylex && pnpm add -D @stylexjs/unplugin"

export const stylexAstroConfig = `import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import stylex from "@stylexjs/unplugin"

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [stylex.vite({ unstable_moduleResolution: { type: "commonJS", rootDir: process.cwd() } })],
  },
})`

export const stylexAstroHead = `<!-- In your layout's <head>: StyleX serves its CSS separately while astro dev runs. -->
{import.meta.env.DEV && <link rel="stylesheet" href="/virtual:stylex.css" />}
{import.meta.env.DEV && <script type="module" is:inline>import("/@id/virtual:stylex:runtime")</script>}`

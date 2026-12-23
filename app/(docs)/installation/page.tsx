import type { Metadata } from "next"
import { homeShareImage } from "@/lib/share-image"
import Link from "next/link"
import { SITE, REPOSITORY } from "@/lib/catalog"
import { highlightCode } from "@/lib/highlight-code"
import { registryConfig, stylexAstroConfig, stylexAstroHead, stylexAstroInstall, stylexNextBabel, stylexNextCss, stylexNextInstall, stylexNextPostcss, viteComponents, viteConfig, viteCss, viteTsconfig, viteUsage } from "@/lib/code-samples"
import { CodePanel } from "@/components/code-panel"
import { InstallCommand } from "@/components/docs/install-command"
import { CopyCommand } from "@/registry/wlkr/copy-command"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const description = "Copy wlkr/ui components into a React project with the shadcn CLI and compile their styles with StyleX. No runtime package, no account."
export const metadata: Metadata = {
  title: "Installation",
  description,
  alternates: { canonical: `${SITE}/installation` },
  openGraph: { type: "article", url: `${SITE}/installation`, siteName: "wlkr/ui", title: "Installation — wlkr/ui", description, images: [homeShareImage] },
}

const emptyCssError = "Cannot read properties of undefined (reading 'proxyOf')"

const markdown = `# Installation

Copy the source into your project with the shadcn CLI. Keep what you need. Change what you like.

## Start with shadcn

Use a React, TypeScript and Tailwind project. New project? Set it up first. No Tailwind? Follow Vite without Tailwind below.

\`\`\`sh
pnpm dlx shadcn@latest init
\`\`\`

The CSS file named in \`components.json\` can't be empty. On an empty file the shadcn CLI stops with \`${emptyCssError}\`, whichever registry the theme comes from.

## Bring a component home

Every component page has this line. It works in any shadcn project, with nothing to configure.

\`\`\`sh
pnpm dlx shadcn@latest add ${SITE}/r/copy-command.json
\`\`\`

Originals land in \`components/wlkr\`. Stock primitives they need come straight from shadcn.

## Shorter names

Add the registry to your project's \`components.json\`, then install by name: \`@wlkr/copy-command\`.

\`\`\`json
${registryConfig}
\`\`\`

## Theme

Components built on the foundations bring the theme with them. Add it on its own to use the WLKR light and dark tokens in the rest of your app: ${SITE}/r/theme.json

## Astro

Use the official \`@astrojs/react\` integration with a compatible Tailwind and shadcn setup, and load interactive components with \`client:load\`.

## Vite without Tailwind

None of the components uses Tailwind. A Vite app needs StyleX, a \`@\` alias and a \`components.json\` written by hand, because \`shadcn init\` asks for Tailwind. Start from the \`react-ts\` template.

\`\`\`sh
${stylexAstroInstall}
\`\`\`

\`vite.config.ts\`:

\`\`\`ts
${viteConfig}
\`\`\`

Add the alias to both \`tsconfig.json\`, which shadcn reads, and \`tsconfig.app.json\`, which TypeScript builds from:

\`\`\`json
${viteTsconfig}
\`\`\`

\`components.json\`:

\`\`\`json
${viteComponents}
\`\`\`

Replace \`src/index.css\`. It must not be empty.

\`\`\`css
${viteCss}
\`\`\`

Add a component and use it in \`src/App.tsx\`:

\`\`\`sh
pnpm dlx shadcn@latest add ${SITE}/r/button.json
\`\`\`

\`\`\`tsx
${viteUsage}
\`\`\`

shadcn also writes \`@theme\` and \`@custom-variant\` blocks that only Tailwind reads, so \`vite build\` warns about two unknown at-rules. Put \`class="dark"\` on \`<html>\` for the dark theme.
`

export default async function Installation() {
  const [config, nextBabel, nextPostcss, nextCss, astroConfig, astroHead, appConfig, appTsconfig, appComponents, appCss, appUsage] = await Promise.all([
    highlightCode(registryConfig, "json"),
    highlightCode(stylexNextBabel, "json"),
    highlightCode(stylexNextPostcss, "tsx"),
    highlightCode(stylexNextCss, "css"),
    highlightCode(stylexAstroConfig, "tsx"),
    highlightCode(stylexAstroHead, "tsx"),
    highlightCode(viteConfig, "tsx"),
    highlightCode(viteTsconfig, "json"),
    highlightCode(viteComponents, "json"),
    highlightCode(viteCss, "css"),
    highlightCode(viteUsage, "tsx"),
  ])
  return <div className="doc">
    <article className="doc-article doc-prose">
      <DocPageHeader href="/installation" title="Installation" lede="Copy the source into your project with the shadcn CLI. Keep what you need. Change what you like." markdown={markdown} />

      <section id="start" aria-labelledby="start-title">
        <h2 id="start-title">Start with shadcn</h2>
        <p>Use a React, TypeScript and Tailwind project. New project? Set it up first. No Tailwind? Follow <a className="text-link" href="#vite">Vite without Tailwind</a>.</p>
        <CopyCommand size="sm" command="pnpm dlx shadcn@latest init" />
        <p>The CSS file named in <code>components.json</code> can’t be empty. On an empty file the shadcn CLI stops with <code>{emptyCssError}</code>, whichever registry the theme comes from.</p>
      </section>

      <section id="stylex" aria-labelledby="stylex-title">
        <h2 id="stylex-title">Add the StyleX compiler</h2>
        <p>Components are written with <a className="text-link" href="https://stylexjs.com">StyleX</a>, which turns their styles into plain CSS when your app builds. Nothing styles anything in the browser. Set it up once per app.</p>
        <h3>Next.js</h3>
        <CopyCommand size="sm" command={stylexNextInstall} />
        <CodePanel code={stylexNextBabel} highlightedCode={nextBabel} filename="babel.config.json" language="json" />
        <CodePanel code={stylexNextPostcss} highlightedCode={nextPostcss} filename="postcss.config.mjs" language="js" />
        <CodePanel code={stylexNextCss} highlightedCode={nextCss} filename="app/stylex.css" language="css" />
        <p>Turbopack reruns PostCSS only when a CSS file changes, so restart <code>next dev</code> after adding a component, or change <code>app/stylex.css</code> to refresh it.</p>
        <h3>Astro and Vite</h3>
        <CopyCommand size="sm" command={stylexAstroInstall} />
        <CodePanel code={stylexAstroConfig} highlightedCode={astroConfig} filename="astro.config.mjs" language="js" />
        <CodePanel code={stylexAstroHead} highlightedCode={astroHead} filename="src/layouts/Layout.astro" language="astro" />
        <p>Components render as plain HTML with no JavaScript unless you give them a <code>client:</code> directive.</p>
      </section>

      <section id="vite" aria-labelledby="vite-title">
        <h2 id="vite-title">Vite without Tailwind</h2>
        <p>None of the components uses Tailwind. A Vite app needs StyleX, a <code>@</code> alias and a <code>components.json</code> written by hand, because <code>shadcn init</code> asks for Tailwind. Start from the <code>react-ts</code> template.</p>
        <CopyCommand size="sm" command={stylexAstroInstall} />
        <CodePanel code={viteConfig} highlightedCode={appConfig} filename="vite.config.ts" language="ts" />
        <p>Add the alias to both <code>tsconfig.json</code>, which shadcn reads, and <code>tsconfig.app.json</code>, which TypeScript builds from.</p>
        <CodePanel code={viteTsconfig} highlightedCode={appTsconfig} filename="tsconfig.app.json" language="json" />
        <CodePanel code={viteComponents} highlightedCode={appComponents} filename="components.json" language="json" />
        <p>Replace <code>src/index.css</code>. It must not be empty.</p>
        <CodePanel code={viteCss} highlightedCode={appCss} filename="src/index.css" language="css" />
        <p>Add a component and use it.</p>
        <CopyCommand size="sm" command={`pnpm dlx shadcn@latest add ${SITE}/r/button.json`} />
        <CodePanel code={viteUsage} highlightedCode={appUsage} filename="src/App.tsx" language="tsx" />
        <p>shadcn also writes <code>@theme</code> and <code>@custom-variant</code> blocks that only Tailwind reads, so <code>vite build</code> warns about two unknown at-rules. Put <code>class=&quot;dark&quot;</code> on <code>&lt;html&gt;</code> for the dark theme.</p>
      </section>

      <section id="add" aria-labelledby="add-title">
        <h2 id="add-title">Bring a component home</h2>
        <p>Every component page has this line. It also installs the tokens the component reads.</p>
        <InstallCommand target={`${SITE}/r/copy-command.json`} />
        <p>Originals land in <code>components/wlkr</code>. Stock primitives they need come straight from shadcn.</p>
      </section>

      <section id="namespace" aria-labelledby="namespace-title">
        <h2 id="namespace-title">Shorter names</h2>
        <p>Add the registry to your project’s <code>components.json</code>, then install by name: <code>@wlkr/copy-command</code>.</p>
        <CodePanel code={registryConfig} highlightedCode={config} filename="components.json" language="json" />
      </section>

      <section id="theme" aria-labelledby="theme-title">
        <h2 id="theme-title">Theme</h2>
        <p>Every component brings the <Link className="text-link" href="/components/theme" prefetch={false}>theme</Link> with it: the light and dark tokens as CSS variables, plus their typed StyleX twins in <code>components/wlkr/tokens.stylex.ts</code>. Components read them with no fallbacks, so a theme switch is one class on the root. Add the theme on its own to use the WLKR tokens in the rest of your app.</p>
      </section>

      <p className="doc-credits">Source on <a className="text-link" href={REPOSITORY}>GitHub</a>. Built with <a className="text-link" href="https://stylexjs.com">StyleX</a>, <a className="text-link" href="https://ui.shadcn.com">shadcn/ui</a>, <a className="text-link" href="https://www.radix-ui.com">Radix</a>, <a className="text-link" href="https://lucide.dev">Lucide</a> and <a className="text-link" href="https://vercel.com/font">Geist</a>. WLKR originals are MIT licensed.</p>
      <DocPager href="/installation" />
    </article>
  </div>
}

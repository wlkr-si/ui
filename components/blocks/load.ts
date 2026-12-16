import { readFile } from "node:fs/promises"
import { installTarget, latestVersion } from "@/lib/catalog"
import type { BlockEntry } from "@/lib/component-meta"
import { highlightCode } from "@/lib/highlight-code"

export type BlockFile = { target: string; language: string; code: string; markup: string }
export type BlockView = {
  slug: string
  name: string
  description: string
  height: number
  /** Added in the latest release: the viewer marks it New, as the Components sidebar does. */
  fresh: boolean
  installTarget: string
  files: BlockFile[]
}

/** Build time: a block's files as they install (target paths, consumer import paths) with highlighted source. */
export async function loadBlock(block: BlockEntry): Promise<BlockView> {
  const files = await Promise.all(block.files.map(async ({ path, target }) => {
    const source = await readFile(`registry/templates/${block.slug}/${path}`, "utf8")
    const code = source.replaceAll("@/registry/wlkr/", "@/components/wlkr/").trimEnd()
    const language = target.endsWith(".tsx") ? "tsx" : "ts"
    return { target, language, code, markup: await highlightCode(code) }
  }))
  return {
    slug: block.slug,
    name: block.name,
    description: block.description.replace(/\.$/, ""),
    height: block.height ?? 930,
    fresh: block.since === await latestVersion(),
    installTarget: installTarget(block),
    files,
  }
}

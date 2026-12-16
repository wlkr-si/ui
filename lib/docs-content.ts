/** Docs pages written in Markdown under content/docs. The same text renders the page and fills Copy page. */
import { readFile } from "node:fs/promises"

export async function readDoc(name: string) {
  const markdown = (await readFile(`${process.cwd()}/content/docs/${name}.md`, "utf8")).trim() + "\n"
  const [, title = name, rest = ""] = markdown.match(/^# (.+)\n+([\s\S]*)$/) ?? []
  const [lede, ...body] = rest.split(/\n\n/)
  return { title, lede: lede.trim(), body: body.join("\n\n"), markdown }
}

export type Release = { version: string; date: string; body: string }

/** CHANGELOG.md, newest first: one entry per "## x.y.z — date" heading. */
export async function readChangelog() {
  const markdown = await readFile(`${process.cwd()}/CHANGELOG.md`, "utf8")
  const releases: Release[] = markdown.split(/^## /m).slice(1).map(chunk => {
    const [heading, ...lines] = chunk.split("\n")
    const [version, date = ""] = heading.split(/\s+[—–-]\s+/)
    return { version: version.trim(), date: date.trim(), body: lines.join("\n").trim() }
  })
  return { markdown, releases }
}

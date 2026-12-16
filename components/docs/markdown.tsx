import * as React from "react"
import Link from "next/link"
import { highlightCode } from "@/lib/highlight-code"
import { CodePanel } from "@/components/code-panel"
import { CopyCommand } from "@/registry/wlkr/copy-command"

/** Renders the small Markdown this site writes (CHANGELOG.md and the docs pages): headings, paragraphs,
 *  lists, fenced code, and inline code, bold and links. Anything else is shown as text. */
type Block =
  | { kind: "heading"; level: 2 | 3; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "code"; language: string; code: string }

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n")
  const blocks: Block[] = []
  let index = 0
  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) { index++; continue }
    const fence = line.match(/^```(\w*)/)
    if (fence) {
      const code: string[] = []
      index++
      while (index < lines.length && !lines[index].startsWith("```")) code.push(lines[index++])
      index++
      blocks.push({ kind: "code", language: fence[1] || "text", code: code.join("\n") })
      continue
    }
    const heading = line.match(/^(#{2,3})\s+(.*)$/)
    if (heading) { blocks.push({ kind: "heading", level: heading[1].length as 2 | 3, text: heading[2].trim() }); index++; continue }
    if (/^#\s/.test(line)) { index++; continue }
    const bullet = /^(\s*)(-|\d+\.)\s+/
    if (bullet.test(line)) {
      const ordered = /^\s*\d+\./.test(line)
      const items: string[] = []
      while (index < lines.length && lines[index].trim()) {
        if (bullet.test(lines[index])) items.push(lines[index].replace(bullet, ""))
        else items[items.length - 1] += " " + lines[index].trim()
        index++
      }
      blocks.push({ kind: "list", ordered, items })
      continue
    }
    const text: string[] = []
    while (index < lines.length && lines[index].trim() && !/^(#{1,3}\s|```|\s*(-|\d+\.)\s)/.test(lines[index])) text.push(lines[index++].trim())
    blocks.push({ kind: "paragraph", text: text.join(" ") })
  }
  return blocks
}

/** Inline code, bold and links. */
export function inline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) out.push(text.slice(last, match.index))
    const key = out.length
    if (match[1] !== undefined) out.push(<code key={key}>{match[1]}</code>)
    else if (match[2] !== undefined) out.push(<strong key={key}>{inline(match[2])}</strong>)
    else {
      const href = match[4]
      out.push(href.startsWith("/") && !/\.(txt|json)$/.test(href)
        ? <Link key={key} className="text-link" href={href} prefetch={false}>{inline(match[3])}</Link>
        : <a key={key} className="text-link" href={href}>{inline(match[3])}</a>)
    }
    last = match.index + match[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

/** A Markdown source as page sections: each level-two heading opens a section with an anchor. */
export async function Markdown({ source, idFor = slugify, bare = false }: { source: string; idFor?: (heading: string) => string; /** Render the blocks alone, with no sections. */ bare?: boolean }) {
  const blocks = parseMarkdown(source)
  const rendered = await Promise.all(blocks.map(async (block, index) => {
    switch (block.kind) {
      case "heading": return block.level === 2 ? null : <h3 key={index}>{inline(block.text)}</h3>
      case "paragraph": return <p key={index}>{inline(block.text)}</p>
      case "list": {
        const Tag = block.ordered ? "ol" : "ul"
        return <Tag key={index} className="doc-list">{block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}</Tag>
      }
      case "code":
        if (block.language === "sh" && !block.code.includes("\n")) return <CopyCommand key={index} size="sm" command={block.code} />
        return <CodePanel key={index} code={block.code} language={block.language} filename={block.language === "json" ? "components.json" : `example.${block.language}`} highlightedCode={await highlightCode(block.code, block.language === "json" ? "json" : "tsx")} />
    }
  }))
  if (bare) return <>{rendered}</>
  // Group into sections at each level-two heading.
  const sections: { heading?: string; body: React.ReactNode[] }[] = [{ body: [] }]
  blocks.forEach((block, index) => {
    if (block.kind === "heading" && block.level === 2) sections.push({ heading: block.text, body: [] })
    else sections.at(-1)!.body.push(rendered[index])
  })
  return <>{sections.map((section, index) => section.heading === undefined
    ? section.body.length ? <div key={index} className="doc-intro">{section.body}</div> : null
    : <section key={index} id={idFor(section.heading)} aria-labelledby={`${idFor(section.heading)}-title`}>
      <h2 id={`${idFor(section.heading)}-title`}>{inline(section.heading)}</h2>
      {section.body}
    </section>)}</>
}

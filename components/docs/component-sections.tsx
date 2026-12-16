import { readFile } from "node:fs/promises"
import * as React from "react"
import { highlightCode } from "@/lib/highlight-code"
import type { CatalogEntry } from "@/lib/component-meta"

/** Pieces of a component's documentation shared by /components/<slug> and /charts: one source, two pages. */

/** Shows a repo file the way it reads once installed: registry imports point at the installed components. */
export async function exampleSource(path: string) {
  const code = (await readFile(`${process.cwd()}/${path}`, "utf8")).replaceAll("@/registry/wlkr/", "@/components/wlkr/").trimEnd()
  return { code, markup: await highlightCode(code, "tsx") }
}

/** Union types wrap between options, never inside one. */
function typeLabel(type: string) {
  const parts = type.split(" | ")
  return parts.map((part, index) => <React.Fragment key={index}><span className="doc-type-part">{part}{index < parts.length - 1 && " |"}</span>{index < parts.length - 1 && " "}</React.Fragment>)
}

/** Catalog prose may mark code with backticks. */
export function rich(text: string) {
  return text.split("`").map((part, index) => index % 2 ? <code key={index}>{part}</code> : part)
}

export function hasApi(entry: CatalogEntry) {
  return entry.api.some(table => table.props.length)
}

/** One table per exported component, with a sub-heading when there are several. */
export function ApiTables({ entry, heading: Heading = "h3" }: { entry: CatalogEntry; heading?: "h3" | "h4" }) {
  return entry.api.map((table, tableIndex) => <div key={tableIndex} className="doc-api">
    {table.title && <Heading>{table.title}</Heading>}
    <div className="doc-table" role="region" aria-label={`${table.title ?? entry.name} reference`} tabIndex={0}>
      <table>
        <thead><tr><th scope="col">{table.columns?.name ?? "Prop"}</th><th scope="col">{table.columns?.type ?? "Type"}</th>{table.props.some(prop => prop.default) && <th scope="col">Default</th>}<th scope="col">Description</th></tr></thead>
        <tbody>{table.props.map(prop => <tr key={prop.name}>
          <th scope="row"><code>{prop.name}</code></th>
          <td><code>{typeLabel(prop.type)}</code></td>
          {table.props.some(row => row.default) && <td>{prop.default && <code>{prop.default}</code>}</td>}
          <td>{rich(prop.description)}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </div>)
}

/** Behaviour notes: keyboard, motion, limits and accessibility, as plain sentences. */
export function BehaviourNotes({ entry }: { entry: CatalogEntry }) {
  return <ul className="doc-notes">{entry.notes.map((note, noteIndex) => <li key={noteIndex}>{rich(note)}</li>)}</ul>
}

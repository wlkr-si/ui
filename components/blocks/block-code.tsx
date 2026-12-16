"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { FileTree, type FileTreeNode } from "@/registry/wlkr/file-tree"
import { Tooltip } from "@/registry/wlkr/tooltip"
import type { BlockFile } from "./load"
import s from "./blocks.module.css"

/** Turns install paths (app/dashboard/page.tsx) into folders and files. */
function toTree(paths: string[]) {
  const root: FileTreeNode[] = []
  for (const path of paths) {
    let level = root
    const parts = path.split("/")
    parts.forEach((name, index) => {
      const leaf = index === parts.length - 1
      let node = level.find(item => item.name === name && Array.isArray(item.children) !== leaf)
      if (!node) { node = leaf ? { name } : { name, children: [] }; level.push(node) }
      if (!leaf) level = node.children!
    })
  }
  return root
}

/** A block's files: a tree on the left, the chosen file's highlighted source on the right. The first file opens first. */
export function BlockCode({ name, files }: { name: string; files: BlockFile[] }) {
  const tree = React.useMemo(() => toTree(files.map(file => file.target)), [files])
  const [selected, setSelected] = React.useState(files[0]?.target)
  const file = files.find(item => item.target === selected) ?? files[0]
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  if (!file) return null

  async function copy() {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(file.code); setCopied(true) } catch { setCopied(false) }
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return <div className={s.code}>
    <div className={s.files}>
      <p>Files</p>
      <FileTree
        className={s.tree}
        selection="wash"
        label={`${name} files`}
        items={tree}
        defaultExpanded="all"
        selected={file.target}
        onSelect={(id, node) => { if (!node.children) { setSelected(id); setCopied(false) } }}
      />
    </div>
    <div className={s.source}>
      <div className={s.caption}>
        <span>{file.target}</span>
        <Tooltip label={copied ? "Copied" : "Copy file"}>
          <Button size="icon-sm" variant="ghost" aria-label={`Copy ${file.target}`} onClick={copy}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </Button>
        </Tooltip>
        <span role="status" className={s.status}>{copied ? `${file.target} copied.` : ""}</span>
      </div>
      <div className={s.markup} tabIndex={0} role="region" aria-label={`${file.target} source`} dangerouslySetInnerHTML={{ __html: file.markup }} />
    </div>
  </div>
}

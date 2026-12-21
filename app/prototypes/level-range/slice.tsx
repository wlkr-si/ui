"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowDown, ArrowUp, Ellipsis, Trash2 } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { IconButton } from "@/registry/wlkr/icon-button"
import { NumberInput } from "@/registry/wlkr/number-input"
import { Popover } from "@/registry/wlkr/popover"
import { ThemeToggle } from "@/registry/wlkr/theme-toggle"
import { color, control, layout, media, space, text, weight } from "../../../registry/wlkr/tokens.stylex"
import type { LevelRangeProps } from "./range"
import { TEAM, type Member } from "./team"

const local = { page: "1200px", side: "136px", name: "184px", effort: "176px", line: "20px", number: "104px", panel: "208px" }

const styles = stylex.create({
  page: {
    "--wlkr-control-h-sm": { default: null, [media.coarse]: control.hLg },
    boxSizing: "border-box",
    maxWidth: local.page,
    marginInline: "auto",
    paddingBottom: `calc(${space[20]} + ${space[8]})`,
    paddingInline: { default: layout.gutter, [media.railDown]: layout.gutterSm },
    color: color.contentPrimary,
    fontSize: text.md,
    lineHeight: 1.5,
  },
  header: { display: "flex", alignItems: "center", gap: space[2], minHeight: layout.headerH, marginBottom: { default: space[6], [media.railDown]: space[2] } },
  title: { margin: 0, marginInlineEnd: "auto", fontSize: text.lg, fontWeight: weight.semibold, lineHeight: 1.4 },
  parallel: { color: color.contentSecondary, whiteSpace: "nowrap" },
  number: { width: local.number },
  group: {
    display: "grid",
    gridTemplateColumns: { default: `${local.side} minmax(0, 1fr)`, [media.panelDown]: "minmax(0, 1fr)" },
    columnGap: space[6],
    rowGap: space[4],
    marginTop: { default: space[10], [media.railDown]: space[8] },
  },
  first: { marginTop: 0 },
  heading: { margin: 0, fontSize: text.md, fontWeight: weight.semibold, lineHeight: local.line },
  rows: { display: "flex", flexDirection: "column", gap: { default: space[4], [media.railDown]: space[6] }, margin: 0, padding: 0, listStyleType: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: {
      default: `${local.name} ${local.effort} minmax(0, 1fr) ${control.hSm}`,
      [media.railDown]: `minmax(0, 1fr) ${local.effort} ${control.hSm}`,
    },
    gridTemplateAreas: { default: '"model effort note more"', [media.railDown]: '"model effort more" "note note note"' },
    columnGap: { default: space[6], [media.railDown]: space[2] },
    rowGap: space[2],
    alignItems: "start",
  },
  model: { gridArea: "model", minWidth: 0, lineHeight: local.line },
  name: { display: "block", fontWeight: weight.medium, overflowWrap: "anywhere" },
  source: { display: "block", color: color.contentSecondary },
  effort: { gridArea: "effort", minWidth: 0 },
  note: { gridArea: "note", minWidth: 0, margin: 0, color: color.contentSecondary },
  more: { gridArea: "more", marginTop: `calc((${control.hSm} - ${local.line}) / -2)` },
  panel: { width: local.panel },
  actions: { display: "flex", flexDirection: "column" },
  action: { width: "100%" },
  none: { margin: 0, color: color.contentTertiary, lineHeight: local.line },
})

export function Slice({ Control }: { Control: React.ComponentType<LevelRangeProps> }) {
  const [team, setTeam] = React.useState(TEAM)
  const [parallel, setParallel] = React.useState<number | null>(8)
  const label = React.useId()

  const edit = (group: string, change: (members: Member[]) => Member[]) =>
    setTeam(current => current.map(item => item.id === group ? { ...item, members: change(item.members) } : item))
  const move = (group: string, from: number, to: number) => edit(group, members => {
    const next = [...members]
    ;[next[from], next[to]] = [next[to], next[from]]
    return next
  })

  return (
    <main {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.header)}>
        <h1 {...stylex.props(styles.title)}>Yoke</h1>
        <span id={label} {...stylex.props(styles.parallel)}>Workers at once</span>
        <NumberInput aria-labelledby={label} size="sm" min={1} max={8} value={parallel} onValueChange={setParallel} xstyle={styles.number} />
        <ThemeToggle />
      </header>
      {team.map((group, order) => (
        <section key={group.id} aria-labelledby={`${label}-${group.id}`} {...stylex.props(styles.group, order === 0 && styles.first)}>
          <h2 id={`${label}-${group.id}`} {...stylex.props(styles.heading)}>{group.title}</h2>
          {group.members.length ? <ul {...stylex.props(styles.rows)}>
            {group.members.map((member, index) => (
              <li key={member.id} data-member={member.id} {...stylex.props(styles.row)}>
                <div {...stylex.props(styles.model)}>
                  <span {...stylex.props(styles.name)}>{member.name}</span>
                  <span {...stylex.props(styles.source)}>{member.source}</span>
                </div>
                <div {...stylex.props(styles.effort)}>
                  <Control
                    name={member.name}
                    levels={member.levels}
                    value={member.range}
                    onChange={range => edit(group.id, members => members.map(item => item.id === member.id ? { ...item, range } : item))}
                  />
                </div>
                <p {...stylex.props(styles.note)}>{member.note}</p>
                <div {...stylex.props(styles.more)}>
                  <Popover aria-label={`${member.name} options`} align="end" flush xstyle={styles.panel} trigger={<IconButton variant="plain" size="sm" aria-label={`${member.name} options`}><Ellipsis /></IconButton>}>
                    <div {...stylex.props(styles.actions)}>
                      <Button variant="ghost" align="start" xstyle={styles.action} disabled={index === 0} onClick={() => move(group.id, index, index - 1)}><ArrowUp />Move up</Button>
                      <Button variant="ghost" align="start" xstyle={styles.action} disabled={index === group.members.length - 1} onClick={() => move(group.id, index, index + 1)}><ArrowDown />Move down</Button>
                      <Button variant="ghost" align="start" xstyle={styles.action} onClick={() => edit(group.id, members => members.filter(item => item.id !== member.id))}><Trash2 />Remove</Button>
                    </div>
                  </Popover>
                </div>
              </li>
            ))}
          </ul> : <p {...stylex.props(styles.none)}>No models</p>}
        </section>
      ))}
    </main>
  )
}

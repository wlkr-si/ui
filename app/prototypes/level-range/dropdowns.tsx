"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Select } from "@/registry/wlkr/select"
import { color, control, media, space, text } from "../../../registry/wlkr/tokens.stylex"
import { END_NAME, ENDS, moveEnd, type LevelRangeProps } from "./range"

const local = { touchHit: "44px", label: "40px", line: "20px" }

const styles = stylex.create({
  root: {
    "--wlkr-control-h-sm": { default: null, [media.coarse]: local.touchHit },
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) minmax(0, 1fr)", [media.coarse]: "minmax(0, 1fr)" },
    columnGap: space[2],
    marginTop: { default: `calc((${control.hSm} - ${local.line}) / -2)`, [media.coarse]: `calc((${local.touchHit} - ${local.line}) / -2)` },
  },
  field: { display: "flex", alignItems: "center", minWidth: 0 },
  label: { display: { default: "none", [media.coarse]: "block" }, flex: "none", width: local.label, color: color.contentSecondary, fontSize: text.md },
  select: { flex: "1", minWidth: 0 },
})

export function Dropdowns({ name, levels, value, onChange }: LevelRangeProps) {
  return (
    <div role="group" aria-label={`${name} effort`} {...stylex.props(styles.root)}>
      {ENDS.map(end => (
        <div key={end} {...stylex.props(styles.field)}>
          <span aria-hidden="true" {...stylex.props(styles.label)}>{end === "min" ? "From" : "To"}</span>
          <Select
            size="sm"
            aria-label={END_NAME[end]}
            value={value[end]}
            xstyle={styles.select}
            onChange={event => onChange(moveEnd(value, end, Number(event.currentTarget.value), levels.length))}
          >
            {levels.map((level, index) => <option key={level} value={index} disabled={end === "min" ? index > value.max : index < value.min}>{level}</option>)}
          </Select>
        </div>
      ))}
    </div>
  )
}

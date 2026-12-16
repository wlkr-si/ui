"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { UserRound } from "lucide-react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, control, radius, space, weight } from "./tokens.stylex"

export type AvatarSize = "xs" | "sm" | "default" | "lg"

export type AvatarProps = Omit<React.ComponentProps<"span">, "children" | "role" | "style"> & {
  name: string
  src?: string
  initials?: string
  size?: AvatarSize
  /** The fill behind the image or initials. `brand` suits a logo mark drawn for the brand green. */
  tone?: "neutral" | "brand"
  /** Where the avatar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type AvatarGroupProps = Omit<React.ComponentProps<"div">, "style"> & {
  max?: number
  /** Where the group sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-grid",
    flex: "none",
    placeItems: "center",
    overflow: "hidden",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderSubtle,
    borderRadius: radius.full,
    backgroundColor: color.fillSecondary,
    color: color.contentPrimary,
    verticalAlign: "middle",
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
  },
  brand: { backgroundColor: color.brand, color: color.brandInk },
  xs: { inlineSize: control.hXs, blockSize: control.hXs, fontSize: control.textXs },
  sm: { inlineSize: control.hSm, blockSize: control.hSm, fontSize: control.textSm },
  md: { inlineSize: control.hMd, blockSize: control.hMd, fontSize: control.textMd },
  lg: { inlineSize: control.hLg, blockSize: control.hLg, fontSize: control.textLg },

  image: { display: "block", inlineSize: "100%", blockSize: "100%", minInlineSize: 0, minBlockSize: 0, objectFit: "cover" },
  person: { display: "block" },
  personXs: { inlineSize: control.textXs, blockSize: control.textXs },
  personSm: { inlineSize: control.textSm, blockSize: control.textSm },
  personMd: { inlineSize: control.textMd, blockSize: control.textMd },
  personLg: { inlineSize: control.textLg, blockSize: control.textLg },

  /** The +N count at the end of a group grows past a circle when the number is long. */
  more: { inlineSize: "auto", paddingInline: space["0_5"] },
  moreXs: { minInlineSize: control.hXs },
  moreSm: { minInlineSize: control.hSm },
  moreMd: { minInlineSize: control.hMd },
  moreLg: { minInlineSize: control.hLg },

  group: { display: "inline-flex", flexWrap: "wrap", alignItems: "center", isolation: "isolate" },
  /** Avatars in a group overlap and wear a ring of the surface, so each edge reads. Small ones overlap less. */
  grouped: {
    boxShadow: `0 0 0 ${space["0_5"]} ${color.surfaceRaised}`,
    marginInlineStart: { default: `calc(${space[1]} * -1)`, ":first-child": 0 },
  },
  groupedSmall: {
    marginInlineStart: { default: `calc(${space["0_5"]} * -1)`, ":first-child": 0 },
  },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const
const personStyle = { xs: styles.personXs, sm: styles.personSm, default: styles.personMd, lg: styles.personLg } as const
const moreStyle = { xs: styles.moreXs, sm: styles.moreSm, default: styles.moreMd, lg: styles.moreLg } as const

/** Avatars inside an AvatarGroup overlap; the group says so through context. */
const InGroup = React.createContext(false)

const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" })
const nameSuffix = /^(?:jr|sr|ii|iii|iv)\.?$/i

function firstGrapheme(text: string) {
  return graphemes.segment(text).containing(0)?.segment ?? ""
}

function initialsFor(name: string) {
  const words = name.trim().split(/\s+/).filter(word => /^\p{L}/u.test(word))
  while (words.length > 1 && nameSuffix.test(words[words.length - 1])) words.pop()

  const first = firstGrapheme(words[0] ?? "")
  const last = words.length > 1 ? firstGrapheme(words[words.length - 1]) : ""
  const firstInitial = firstGrapheme(first.toUpperCase())
  return /\p{Cased}/u.test(first) && /\p{Cased}/u.test(last)
    ? firstInitial + firstGrapheme(last.toUpperCase())
    : firstInitial
}

function AvatarRoot({ name, src, initials = initialsFor(name), size = "default", tone = "neutral", more = false, className, xstyle, ...props }: AvatarProps & { more?: boolean }) {
  const grouped = React.useContext(InGroup)
  const decorative = name.trim() === ""
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    tone === "brand" && styles.brand,
    more && styles.more,
    more && moreStyle[size],
    grouped && styles.grouped,
    grouped && (size === "xs" || size === "sm") && styles.groupedSmall,
    xstyle,
  )
  return <AvatarPrimitive.Root
    {...props}
    {...sx}
    className={className ? `${sx.className ?? ""} ${className}` : sx.className}
    data-size={size}
    role={decorative ? undefined : "img"}
    aria-label={decorative ? undefined : name}
    aria-hidden={decorative || props["aria-hidden"]}
  >
    {src && <AvatarPrimitive.Image {...stylex.props(styles.image)} src={src} alt="" />}
    <AvatarPrimitive.Fallback aria-hidden="true">{initials || <UserRound {...stylex.props(styles.person, personStyle[size])} />}</AvatarPrimitive.Fallback>
  </AvatarPrimitive.Root>
}

/** A circular image or initials for a person or team, on the shared control sizes. */
export function Avatar(props: AvatarProps) {
  return <AvatarRoot {...props} />
}

/** The avatars in order, with fragments opened up so each one counts. */
function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap(child =>
    React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === React.Fragment ? flatten(child.props.children) : [child])
}

/** Overlapping avatars, with an optional limit that folds the rest into a +N count. */
export function AvatarGroup({ children, className, xstyle, max, ...props }: AvatarGroupProps) {
  const avatars = max != null && Number.isFinite(max) ? flatten(children) : undefined
  const visible = avatars?.slice(0, Math.max(0, max ?? 0))
  const extra = avatars && visible ? avatars.length - visible.length : 0
  const sibling = visible?.[visible.length - 1] ?? avatars?.[0]
  const size = React.isValidElement<AvatarProps>(sibling) ? sibling.props.size : undefined
  const sx = stylex.props(styles.group, xstyle)

  return <div {...props} {...sx} role="group" className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <InGroup.Provider value>
      {extra > 0 ? <>
        {visible}
        <AvatarRoot name={`${extra} more`} initials={`+${extra}`} size={size} more />
      </> : children}
    </InGroup.Provider>
  </div>
}

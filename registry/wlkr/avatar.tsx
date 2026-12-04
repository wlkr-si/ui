"use client"

import * as React from "react"
import { UserRound } from "lucide-react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "default" | "lg"

export type AvatarProps = Omit<React.ComponentProps<"span">, "children" | "role"> & {
  name: string
  src?: string
  initials?: string
  size?: AvatarSize
}

export type AvatarGroupProps = React.ComponentProps<"div"> & { max?: number }

const styles = `
.wlkr-avatar {
  --wlkr-avatar-size: var(--wlkr-control-h-md);
  --wlkr-avatar-text: var(--wlkr-control-text-md);
  box-sizing: border-box; display: inline-grid; flex: none; place-items: center;
  inline-size: var(--wlkr-avatar-size); block-size: var(--wlkr-avatar-size); overflow: hidden;
  border: var(--wlkr-control-border) solid var(--wlkr-border-subtle); border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-fill-secondary); color: var(--wlkr-content-primary); vertical-align: middle;
  font-family: inherit; font-size: var(--wlkr-avatar-text); font-weight: var(--wlkr-weight-medium); line-height: 1;
}
.wlkr-avatar[data-size=xs] { --wlkr-avatar-size: var(--wlkr-control-h-xs); --wlkr-avatar-text: var(--wlkr-control-text-xs); }
.wlkr-avatar[data-size=sm] { --wlkr-avatar-size: var(--wlkr-control-h-sm); --wlkr-avatar-text: var(--wlkr-control-text-sm); }
.wlkr-avatar[data-size=lg] { --wlkr-avatar-size: var(--wlkr-control-h-lg); --wlkr-avatar-text: var(--wlkr-control-text-lg); }
.wlkr-avatar-image { display: block; inline-size: 100%; block-size: 100%; min-inline-size: 0; min-block-size: 0; object-fit: cover; }
.wlkr-avatar-person { display: block; inline-size: var(--wlkr-avatar-text); block-size: var(--wlkr-avatar-text); }
.wlkr-avatar-more { min-inline-size: var(--wlkr-avatar-size); inline-size: auto; padding-inline: var(--wlkr-space-0_5); }
.wlkr-avatar-group { display: inline-flex; flex-wrap: wrap; align-items: center; isolation: isolate; }
.wlkr-avatar-group > .wlkr-avatar { box-shadow: 0 0 0 var(--wlkr-space-0_5) var(--wlkr-surface-raised); }
.wlkr-avatar-group > .wlkr-avatar + .wlkr-avatar { margin-inline-start: calc(var(--wlkr-space-1) * -1); }
.wlkr-avatar-group > .wlkr-avatar + .wlkr-avatar:is([data-size=xs], [data-size=sm]) { margin-inline-start: calc(var(--wlkr-space-0_5) * -1); }
`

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

export function Avatar({ name, src, initials = initialsFor(name), size = "default", className, ...props }: AvatarProps) {
  const decorative = name.trim() === ""
  return <>
    <style href="wlkr-avatar" precedence="default">{styles}</style>
    <AvatarPrimitive.Root
      {...props}
      className={cn("wlkr-avatar", className)}
      data-size={size}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || props["aria-hidden"]}
    >
      {src && <AvatarPrimitive.Image className="wlkr-avatar-image" src={src} alt="" />}
      <AvatarPrimitive.Fallback aria-hidden="true">{initials || <UserRound className="wlkr-avatar-person" />}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  </>
}

/** The avatars in order, with fragments opened up so each one counts. */
function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap(child =>
    React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === React.Fragment ? flatten(child.props.children) : [child])
}

export function AvatarGroup({ children, className, max, ...props }: AvatarGroupProps) {
  const avatars = max != null && Number.isFinite(max) ? flatten(children) : undefined
  const visible = avatars?.slice(0, Math.max(0, max ?? 0))
  const extra = avatars && visible ? avatars.length - visible.length : 0
  const sibling = visible?.[visible.length - 1] ?? avatars?.[0]
  const size = React.isValidElement<AvatarProps>(sibling) ? sibling.props.size : undefined

  return <div {...props} role="group" className={cn("wlkr-avatar-group", className)}>
    {extra > 0 ? <>
      {visible}
      <Avatar name={`${extra} more`} initials={`+${extra}`} size={size} className="wlkr-avatar-more" />
    </> : children}
  </div>
}

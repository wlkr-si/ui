"use client"

import type * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "default" | "lg"

export type AvatarProps = Omit<React.ComponentProps<"span">, "children" | "role"> & {
  name: string
  src?: string
  initials?: string
  size?: AvatarSize
}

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
.wlkr-avatar-group { display: inline-flex; flex-wrap: wrap; align-items: center; isolation: isolate; }
.wlkr-avatar-group > .wlkr-avatar { box-shadow: 0 0 0 var(--wlkr-space-0_5) var(--wlkr-surface-raised); }
.wlkr-avatar-group > .wlkr-avatar + .wlkr-avatar { margin-inline-start: calc(var(--wlkr-space-1) * -1); }
.wlkr-avatar-group > .wlkr-avatar + .wlkr-avatar:is([data-size=xs], [data-size=sm]) { margin-inline-start: calc(var(--wlkr-space-0_5) * -1); }
`

function initialsFor(name: string) {
  const words = name.trim().split(/\s+/)
  const first = Array.from(words[0])[0] ?? ""
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : ""
  return `${first}${last}`.toLocaleUpperCase()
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
      <AvatarPrimitive.Fallback aria-hidden="true">{initials}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  </>
}

export function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} role="group" className={cn("wlkr-avatar-group", className)} />
}

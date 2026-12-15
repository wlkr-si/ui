import * as React from "react"
import { cn } from "@/lib/utils"

export type CardProps = React.ComponentProps<"div"> & {
  /** Sets the group on a flat tint of the page. Leave it off unless space alone cannot hold the group together. */
  tint?: boolean
}
export type CardHeaderProps = React.ComponentProps<"div">
export type CardTitleProps = React.ComponentProps<"h3"> & {
  /** The heading level that fits the page's outline. */
  as?: "h2" | "h3" | "h4"
}
export type CardToolsProps = React.ComponentProps<"div">
export type CardContentProps = React.ComponentProps<"div">
export type CardFooterProps = React.ComponentProps<"div">
export type CardCaptionProps = React.ComponentProps<"p">

const styles = `
.wlkr-card {
  --wlkr-card-gap: var(--wlkr-space-3);
  box-sizing: border-box; position: relative; display: flex; flex-direction: column;
  min-width: 0; gap: var(--wlkr-card-gap);
  color: var(--wlkr-content-primary); font-family: inherit;
}
/* By default a card draws nothing: its title, its spacing and the space around it are the group. */
.wlkr-card[data-tint] { padding: var(--wlkr-space-5); border-radius: var(--wlkr-radius-xl); background: var(--wlkr-surface-raised); }
.wlkr-card-header {
  display: flex; flex-wrap: wrap; align-items: center; gap: var(--wlkr-space-2) var(--wlkr-space-3);
}
.wlkr-card-title {
  display: flex; align-items: center; flex: auto; gap: var(--wlkr-space-2); min-width: 0; margin: 0;
  font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: 1.4; overflow-wrap: anywhere;
}
.wlkr-card-tools { display: flex; flex-wrap: wrap; align-items: center; gap: var(--wlkr-space-1_5); min-width: 0; max-width: 100%; margin-inline-start: auto; }
/* A ghost button's padding is invisible at rest, so its words line up with the card's edge. */
.wlkr-card-tools:has(> .wlkr-button[data-variant=ghost]:last-child) { margin-inline-end: calc(-1 * var(--wlkr-control-px-sm)); }
.wlkr-card-content { position: relative; min-width: 0; font-size: var(--wlkr-text-md); line-height: 1.5; overflow-wrap: anywhere; }
.wlkr-card-caption {
  margin: 0; color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-sm); line-height: 1.5; overflow-wrap: anywhere;
}
/* A caption straight after the header belongs to the title, so it sits closer than the card's other blocks. */
.wlkr-card-header + .wlkr-card-caption { margin-block-start: calc(var(--wlkr-space-1) - var(--wlkr-card-gap)); }
@media (forced-colors: active) { .wlkr-card[data-tint] { outline: var(--wlkr-control-border) solid CanvasText; } }
.wlkr-card:focus-visible, .wlkr-card :where(:focus-visible) {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
`

export function Card({ tint, className, children, ...props }: CardProps) {
  return <>
    <style href="wlkr-card" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-card", className)} data-tint={tint || undefined}>{children}</div>
  </>
}
export function CardHeader({ className, ...props }: CardHeaderProps) { return <div {...props} className={cn("wlkr-card-header", className)} /> }
export function CardTitle({ as: Heading = "h3", className, ...props }: CardTitleProps) { return <Heading {...props} className={cn("wlkr-card-title", className)} /> }
export function CardTools({ className, ...props }: CardToolsProps) { return <div {...props} className={cn("wlkr-card-tools", className)} /> }
export function CardContent({ className, ...props }: CardContentProps) { return <div {...props} className={cn("wlkr-card-content", className)} /> }
export function CardFooter({ className, ...props }: CardFooterProps) { return <div {...props} className={cn("wlkr-card-footer", className)} /> }
export function CardCaption({ className, ...props }: CardCaptionProps) { return <p {...props} className={cn("wlkr-card-caption", className)} /> }

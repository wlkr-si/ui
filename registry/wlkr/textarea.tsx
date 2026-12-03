import type * as React from "react"
import { cn } from "@/lib/utils"

export type TextareaSize = "xs" | "sm" | "default" | "lg"

export type TextareaProps = React.ComponentProps<"textarea"> & {
  size?: TextareaSize
}

const styles = `
.wlkr-textarea {
  --wlkr-textarea-h: var(--wlkr-control-h-md);
  --wlkr-textarea-px: var(--wlkr-control-px-md);
  --wlkr-textarea-text: var(--wlkr-control-text-md);
  --wlkr-textarea-line: calc(var(--wlkr-textarea-text) * 1.5);
  box-sizing: border-box; display: block; min-width: 0; max-width: 100%;
  min-height: var(--wlkr-textarea-h); padding-inline: var(--wlkr-textarea-px);
  padding-block: calc((var(--wlkr-textarea-h) - var(--wlkr-textarea-line)) / 2 - var(--wlkr-control-border));
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-md);
  background: transparent; color: var(--wlkr-content-primary); color-scheme: var(--wlkr-color-scheme); resize: vertical;
  font-family: inherit; font-size: var(--wlkr-textarea-text); font-weight: var(--wlkr-weight-medium); line-height: var(--wlkr-textarea-line);
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-textarea[data-size=xs] {
  --wlkr-textarea-h: var(--wlkr-control-h-xs); --wlkr-textarea-px: var(--wlkr-control-px-xs);
  --wlkr-textarea-text: var(--wlkr-control-text-xs); border-radius: var(--wlkr-radius-sm);
}
.wlkr-textarea[data-size=sm] {
  --wlkr-textarea-h: var(--wlkr-control-h-sm); --wlkr-textarea-px: var(--wlkr-control-px-sm);
  --wlkr-textarea-text: var(--wlkr-control-text-sm);
}
.wlkr-textarea[data-size=lg] {
  --wlkr-textarea-h: var(--wlkr-control-h-lg); --wlkr-textarea-px: var(--wlkr-control-px-lg);
  --wlkr-textarea-text: var(--wlkr-control-text-lg);
}
.wlkr-textarea::placeholder { color: var(--wlkr-content-tertiary); opacity: 1; }
.wlkr-textarea:focus {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-textarea:disabled { opacity: var(--wlkr-disabled-opacity); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-textarea:where(:enabled:hover) { border-color: var(--wlkr-border-strong); }
}
.wlkr-textarea:is([aria-invalid=true],[aria-invalid=grammar],[aria-invalid=spelling]) { border-color: var(--wlkr-danger); }
@media (prefers-reduced-motion: reduce) {
  .wlkr-textarea { transition: none; }
}
`

export function Textarea({ size = "default", rows = 3, className, ...props }: TextareaProps) {
  return <>
    <style href="wlkr-textarea" precedence="default">{styles}</style>
    <textarea {...props} rows={rows} data-size={size} className={cn("wlkr-textarea", className)} />
  </>
}

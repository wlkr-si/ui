"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, space, text, weight } from "./tokens.stylex"

export type DitherDialogProps = Omit<React.ComponentPropsWithoutRef<"dialog">, "open" | "title" | "children" | "onCancel" | "onClose" | "style"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  /** Footer slot, usually buttons. */
  actions?: React.ReactNode
  /** Close when the backdrop is clicked. Escape always closes. */
  dismissible?: boolean
  /** Max width: 360px or 480px. */
  size?: "sm" | "md"
  /** Where the dialog sits: margins, width and placement. */
  xstyle?: LayoutStyles
}

/** Values only DitherDialog has. Everything else comes from the tokens. */
const local = {
  width: "480px",
  widthSm: "360px",
  titleSize: text.xl,
  titleLeading: 1.3,
  bodySize: text.md,
  bodyLeading: 1.5,
  /** The close button pulls into the panel's corner. */
  closeOffset: `calc(-1 * ${space[1]})`,
  glyph: "10px",
  /** A 2×2 checker of ink, 4px square: the backdrop's final density. */
  checker: `conic-gradient(${color.contentPrimary} 25%, transparent 0 50%, ${color.contentPrimary} 0 75%, transparent 0)`,
  /** One ink pixel in every 2×2, then every 4×4 cell: the first two densities. */
  sparse: `conic-gradient(from 270deg at 2px 2px, ${color.contentPrimary} 25%, transparent 0)`,
  dot: "4px 4px",
  dotSparse: "8px 8px",
  veil: 0.55,
  ditherIn: "240ms",
  snapIn: "160ms",
  rise: "translateY(12px)",
}

const dither = stylex.keyframes({
  "0%": { backgroundImage: "none" },
  "25%": { backgroundImage: local.sparse, backgroundSize: local.dotSparse },
  "50%": { backgroundImage: local.sparse, backgroundSize: local.dot },
  "75%": { backgroundImage: local.checker, backgroundSize: local.dot },
  "100%": { backgroundImage: local.checker, backgroundSize: local.dot },
})
const snap = stylex.keyframes({
  "0%": { transform: local.rise },
  "100%": { transform: "none" },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    width: `calc(100% - ${space[8]})`,
    maxWidth: local.width,
    maxHeight: `calc(100% - ${space[8]})`,
    margin: "auto",
    padding: 0,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.contentPrimary,
    borderRadius: 0,
    boxShadow: "none",
    backgroundColor: color.surfacePage,
    color: color.contentPrimary,
    overflow: "auto",
    "::backdrop": {
      backgroundColor: "transparent",
      // local.checker and local.dot, written out: valid-styles only takes literals for these two here.
      backgroundImage: `conic-gradient(${color.contentPrimary} 25%, transparent 0 50%, ${color.contentPrimary} 0 75%, transparent 0)`,
      backgroundSize: "4px 4px",
      opacity: local.veil,
    },
  },
  sm: { maxWidth: local.widthSm },
  /** The entrance: the panel snaps up in three steps while the backdrop dithers in. */
  opening: {
    animationName: { default: snap, [media.reducedMotion]: "none" },
    animationDuration: local.snapIn,
    animationTimingFunction: "steps(3, end)",
    animationFillMode: "both",
    "::backdrop": {
      animationName: { default: dither, [media.reducedMotion]: "none" },
      animationDuration: local.ditherIn,
      animationTimingFunction: "steps(1, end)",
      animationFillMode: "both",
    },
  },
  panel: { display: "flex", flexDirection: "column", gap: space[4], padding: space[5] },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: space[4] },
  titles: { display: "flex", flexDirection: "column", gap: space["1_5"], minWidth: 0 },
  title: { margin: 0, fontSize: local.titleSize, fontWeight: weight.semibold, lineHeight: local.titleLeading },
  description: { margin: 0, fontSize: local.bodySize, lineHeight: local.bodyLeading, color: color.contentSecondary },
  body: { display: { default: null, ":empty": "none" }, fontSize: local.bodySize, lineHeight: local.bodyLeading },
  actions: { display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: space[2] },
  close: {
    flex: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: control.hSm,
    height: control.hSm,
    marginTop: local.closeOffset,
    marginRight: local.closeOffset,
    marginBottom: 0,
    marginLeft: 0,
    padding: 0,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: 0,
    backgroundColor: { default: "transparent", ":hover": color.contentPrimary },
    color: { default: "inherit", ":hover": color.surfacePage },
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  glyph: { display: "block", width: local.glyph, height: local.glyph },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A native modal over an ordered-dither backdrop. Flat paper, ink outline, stepped entrance. */
export function DitherDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  actions,
  dismissible = true,
  size = "md",
  className,
  xstyle,
  ...props
}: DitherDialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null)
  const downOnBackdrop = React.useRef(false)
  const id = React.useId()
  const titleId = `${id}-title`
  const descId = `${id}-desc`

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    else if (!open && el.open) el.close()
  }, [open])

  React.useEffect(() => {
    const el = ref.current
    return () => {
      if (el?.open) el.close()
    }
  }, [])

  return (
    <dialog
      {...props}
      ref={ref}
      {...withClass(stylex.props(styles.root, size === "sm" && styles.sm, open && styles.opening, xstyle), className)}
      data-size={size === "sm" ? "sm" : "md"}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onCancel={event => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => {
        if (open) onOpenChange(false)
      }}
      onPointerDown={event => {
        downOnBackdrop.current = event.target === event.currentTarget
      }}
      onClick={event => {
        const onBackdrop = event.target === event.currentTarget && downOnBackdrop.current
        downOnBackdrop.current = false
        if (onBackdrop && dismissible) onOpenChange(false)
      }}
    >
      <div {...stylex.props(styles.panel)}>
        <div {...stylex.props(styles.head)}>
          <div {...stylex.props(styles.titles)}>
            <h2 id={titleId} {...stylex.props(styles.title)}>{title}</h2>
            {description ? <p id={descId} {...stylex.props(styles.description)}>{description}</p> : null}
          </div>
          <button type="button" {...stylex.props(styles.close)} aria-label="Close" onClick={() => onOpenChange(false)}>
            <svg {...stylex.props(styles.glyph)} viewBox="0 0 5 5" aria-hidden="true" shapeRendering="crispEdges" fill="currentColor">
              <rect x="0" y="0" width="1" height="1" /><rect x="4" y="0" width="1" height="1" />
              <rect x="1" y="1" width="1" height="1" /><rect x="3" y="1" width="1" height="1" />
              <rect x="2" y="2" width="1" height="1" />
              <rect x="1" y="3" width="1" height="1" /><rect x="3" y="3" width="1" height="1" />
              <rect x="0" y="4" width="1" height="1" /><rect x="4" y="4" width="1" height="1" />
            </svg>
          </button>
        </div>
        {children !== undefined && children !== null ? <div {...stylex.props(styles.body)}>{children}</div> : null}
        {actions ? <div {...stylex.props(styles.actions)}>{actions}</div> : null}
      </div>
    </dialog>
  )
}

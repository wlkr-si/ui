import { readFileSync } from "node:fs"
import { ImageResponse } from "next/og"
import type { ReactElement, ReactNode } from "react"
import { contrastRatio, parseOpaqueHex } from "./contrast"
import { starterMask } from "./pixel-mask"
import { ramps } from "./tokens"

const tone = (ramp: string, step: string) => ramps.find(item => item.name === ramp)?.steps.find(([name]) => name === step)?.[1] ?? "#000000"

const ink = {
  page: tone("gray", "1000"),
  raised: tone("gray", "925"),
  overlay: tone("gray", "850"),
  quiet: tone("gray", "800"),
  primary: tone("gray", "25"),
  secondary: tone("gray", "400"),
  tertiary: tone("gray", "500"),
  brand: tone("green", "400"),
  white: tone("gray", "0"),
  black: tone("gray", "1000"),
}

const svg = (path: string) => "data:image/svg+xml;base64," + readFileSync(path).toString("base64")
const mark = svg("public/wlkr-mark-dark.svg")
const endorsement = svg("public/brand/part-of-wlkr-si-dark.svg")
const face = (name: string, file: string, weight: 400 | 500 | 600) => ({ name, data: readFileSync(`lib/og-fonts/${file}`), weight, style: "normal" as const })
const fonts = [face("Geist", "geist-400.ttf", 400), face("Geist", "geist-500.ttf", 500), face("Geist", "geist-600.ttf", 600), face("Geist Mono", "geist-mono-400.ttf", 400)]

export const socialSize = { width: 1200, height: 630 }

export function socialImage(preview: ReactElement) {
  return new ImageResponse(preview, { ...socialSize, fonts })
}

const edge = 80

function Frame({ children }: { children: ReactNode }) {
  return <div style={{ position: "relative", display: "flex", width: 1200, height: 630, background: ink.page, color: ink.primary, fontFamily: "Geist" }}>
    <div style={{ position: "absolute", left: edge, top: 56, width: 1200 - edge * 2, height: 48, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} alt="" width={46} height={46} />
        <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: -1 }}>wlkr/ui</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={endorsement} alt="Part of WLKR.SI" width={230} height={40} />
    </div>
    {children}
  </div>
}

const sessions = [["Aug", 14], ["Sep", 22], ["Oct", 17], ["Nov", 24], ["Dec", 9]] as const

const stage = { left: 716, top: 164, width: 544, height: 526 }

function Stage({ background, centred, children }: { background: string; centred?: boolean; children: ReactNode }) {
  const layout = centred ? { alignItems: "center", justifyContent: "center", padding: "0 60px 60px 0" } : { flexDirection: "column" as const, padding: "44px 104px 104px 44px" }
  return <div style={{ position: "absolute", ...stage, display: "flex", ...layout, borderRadius: 28, background }}>{children}</div>
}

function Glimpse() {
  const peak = Math.max(...sessions.map(([, value]) => value))
  return <Stage background={ink.raised}>
    <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.4 }}>Sessions recorded</span>
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexGrow: 1 }}>
      {sessions.map(([month, value]) => <div key={month} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        {value === peak && <div style={{ position: "absolute", top: -62, display: "flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px", borderRadius: 12, background: ink.overlay, fontSize: 22, whiteSpace: "nowrap" }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: ink.brand }} />
          <span style={{ fontWeight: 500 }}>{value}</span>
          <span style={{ color: ink.secondary }}>sessions</span>
        </div>}
        <div style={{ width: 64, height: Math.round((value / peak) * 168), borderRadius: 8, background: value === peak ? ink.brand : ink.quiet }} />
        <span style={{ fontFamily: "Geist Mono", fontSize: 20, color: ink.tertiary }}>{month}</span>
      </div>)}
    </div>
  </Stage>
}

function Headline({ title, quiet, lines }: { title: string; quiet?: string; lines: string[] }) {
  return <div style={{ position: "absolute", left: edge, top: 152, display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 100, fontWeight: 600, lineHeight: 1, letterSpacing: -4.5 }}>
      <span>{title}</span>
      {quiet && <span style={{ color: ink.tertiary }}>{quiet}</span>}
    </div>
    <div style={{ display: "flex", flexDirection: "column", marginTop: 32, fontSize: 40, lineHeight: 1.3, letterSpacing: -0.4, color: ink.secondary }}>
      {lines.map(line => <span key={line}>{line}</span>)}
    </div>
  </div>
}

function PixelArt({ cell, gap }: { cell: number; gap: number }) {
  return <div style={{ display: "flex", flexDirection: "column", gap }}>
    {starterMask().map((row, y) => <div key={y} style={{ display: "flex", gap }}>{[...row].map((value, x) => <div key={x} style={{ width: cell, height: cell, borderRadius: 4, background: value === "#" ? ink.brand : "transparent" }} />)}</div>)}
  </div>
}

function ContrastSample() {
  const ratio = contrastRatio(parseOpaqueHex(ink.black)!, parseOpaqueHex(ink.white)!)
  return <Stage background={ink.white}>
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flexGrow: 1, color: ink.black }}>
      <span style={{ fontSize: 168, fontWeight: 600, lineHeight: 0.9, letterSpacing: -7 }}>Aa</span>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: -1.5 }}>{ratio.toFixed(2)}:1</span>
        <span style={{ display: "flex", alignItems: "center", height: 40, padding: "0 14px", borderRadius: 8, background: ink.brand, fontSize: 22, fontWeight: 600 }}>AAA</span>
      </div>
    </div>
  </Stage>
}

const lede = (text: string, limit = 52) => {
  const [first, ...rest] = text.split(/(?<=[.!?])\s+(?=[A-Z])/)
  let out = first
  for (const next of rest) { if (out.length + next.length + 1 > limit) break; out += " " + next }
  if (out.length <= limit) return out
  const colon = out.indexOf(":")
  if (colon > 0 && colon < limit) return out.slice(0, colon) + "."
  return out.slice(0, out.lastIndexOf(" ", limit - 1)).replace(/[,;]$/, "") + "…"
}

function Entry({ eyebrow, name, summary, command }: { eyebrow?: string; name: string; summary?: string; command?: string }) {
  const size = name.length <= 9 ? 128 : name.length <= 13 ? 116 : name.length <= 16 ? 100 : 88
  return <Frame>
    <div style={{ position: "absolute", left: edge, top: 148, width: 1200 - edge * 2, display: "flex", flexDirection: "column" }}>
      {eyebrow && <span style={{ fontSize: 34, fontWeight: 500, color: ink.brand }}>{eyebrow}</span>}
      <span style={{ marginTop: 6, fontSize: size, fontWeight: 600, lineHeight: 1.05, letterSpacing: -size * 0.04 }}>{name}</span>
      {summary && <span style={{ marginTop: 24, width: 980, fontSize: 40, lineHeight: 1.3, letterSpacing: -0.4, color: ink.secondary, textWrap: "balance" }}>{lede(summary)}</span>}
      {command && <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28, fontFamily: "Geist Mono", fontSize: 28, color: ink.tertiary }}>
        <span style={{ color: ink.brand }}>$</span>
        <span>{command}</span>
      </div>}
    </div>
  </Frame>
}

export type SocialPreviewProps =
  | { kind: "home" | "pixels" | "contrast" }
  | { kind: "entry"; eyebrow?: string; name: string; summary?: string; command?: string }

export function SocialPreview(props: SocialPreviewProps) {
  if (props.kind === "entry") return <Entry {...props} />
  if (props.kind === "pixels") return <Frame>
    <Headline title="Pixels" lines={["Draw a pixel mask, colour it,", "then share or download it."]} />
    <Stage background={ink.raised} centred><PixelArt cell={34} gap={8} /></Stage>
  </Frame>
  if (props.kind === "contrast") return <Frame>
    <Headline title="Contrast" lines={["Text and background contrast,", "checked against WCAG 2.2."]} />
    <ContrastSample />
  </Frame>
  return <Frame>
    <Headline title="Interfaces," quiet="reduced." lines={["React components and blocks", "you install as source."]} />
    <Glimpse />
  </Frame>
}

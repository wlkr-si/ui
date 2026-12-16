import type { Metadata } from "next"
import Link from "next/link"
import { highlightCode } from "@/lib/highlight-code"
import { prototypeCode } from "@/lib/code-samples"
import { DisclosureCodePrototype } from "@/components/disclosure-code-prototype"
import { FooterControls } from "@/registry/wlkr/footer-controls"
import { ComboboxPrototypes } from "@/components/combobox-prototypes"

export const metadata:Metadata={title:"Control studies — wlkr/ui",robots:{index:false,follow:false}}
export default async function ControlStudies(){return <main style={{maxWidth:1180,margin:"0 auto",padding:"var(--wlkr-space-10) clamp(var(--wlkr-space-6),6vw,var(--wlkr-space-20)) var(--wlkr-space-20)"}}><Link href="/" style={{fontSize:"var(--wlkr-text-md)",color:"var(--muted-foreground)",textDecoration:"none"}}>wlkr/ui <span aria-hidden="true">/</span> Control studies</Link><ComboboxPrototypes/><DisclosureCodePrototype highlightedCode={await highlightCode(prototypeCode,"tsx")}/><footer style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"var(--wlkr-space-6)",paddingTop:"var(--wlkr-space-10)"}}><p style={{fontSize:"var(--wlkr-text-xs)",color:"var(--muted-foreground)"}}>WLKR.SI · Interface studies</p><FooterControls agentHref="/llms.txt"/></footer></main>}

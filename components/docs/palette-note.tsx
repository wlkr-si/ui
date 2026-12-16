import Link from "next/link"
import { Palette } from "lucide-react"
import s from "./palette-note.module.css"

/** On the page of a component that is not on the system yet: Create's palette does not reach it. */
export function PaletteNote() {
  return <p className={s.note}>
    <Palette aria-hidden="true" className={s.icon} />
    <span>This component does not follow the palette from <Link href="/create" prefetch={false}>Create</Link> yet: it keeps the WLKR colours, radius and fonts whatever you choose there.</span>
  </p>
}

"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Bars } from "./bars"
import { Dropdowns } from "./dropdowns"
import { Handles } from "./handles"
import { Slice } from "./slice"
import { Words } from "./words"
import "./picker.css"

const variants = [
  { name: "Bars", Control: Bars },
  { name: "Handles", Control: Handles },
  { name: "Words", Control: Words },
  { name: "Dropdowns", Control: Dropdowns },
]

function Picker({ current, onPick }: { current: number; onPick: (index: number) => void }) {
  const picker = React.useRef<HTMLElement>(null)
  const highlight = React.useRef<HTMLSpanElement>(null)

  React.useLayoutEffect(() => {
    function moveHighlight() {
      const item = picker.current!.querySelectorAll<HTMLElement>(".proto-picker-item")[current]
      highlight.current!.style.width = `${item.offsetWidth}px`
      highlight.current!.style.transform = `translateX(${item.offsetLeft}px)`
    }
    moveHighlight()
    window.addEventListener("resize", moveHighlight)
    return () => window.removeEventListener("resize", moveHighlight)
  }, [current])

  React.useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => picker.current?.setAttribute("data-ready", ""))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <nav ref={picker} className="proto-picker" aria-label="Prototype variants">
      <span ref={highlight} className="proto-picker-highlight" aria-hidden="true" />
      {variants.map(({ name }, index) => (
        <button
          key={name}
          type="button"
          className="proto-picker-item"
          data-active={index === current ? "" : undefined}
          aria-current={index === current ? "true" : undefined}
          onClick={() => onPick(index)}
        >{name}</button>
      ))}
    </nav>
  )
}

export function LevelRangePrototype() {
  const asked = Number(useSearchParams().get("v"))
  const [shown, setShown] = React.useState({ index: variants[asked - 1] ? asked - 1 : 0, mount: 0 })

  const show = React.useCallback((next: (index: number) => number) => setShown(last => ({ index: next(last.index), mount: last.mount + 1 })), [])

  React.useEffect(() => {
    const url = new URL(window.location.href)
    url.searchParams.set("v", String(shown.index + 1))
    window.history.replaceState(null, "", url)
  }, [shown.index])

  React.useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const number = parseInt(event.key, 10)
      if (number >= 1 && number <= variants.length) show(() => number - 1)
      else if (event.key === "ArrowRight") show(index => (index + 1) % variants.length)
      else if (event.key === "ArrowLeft") show(index => (index - 1 + variants.length) % variants.length)
      else if (event.key === "r" || event.key === "R") show(index => index)
    }
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [show])

  return (
    <>
      <Slice key={shown.mount} Control={variants[shown.index].Control} />
      <Picker current={shown.index} onPick={index => show(() => index)} />
    </>
  )
}

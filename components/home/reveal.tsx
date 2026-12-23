"use client"

import * as React from "react"
import s from "./reveal.module.css"

const nudge = 40
const catchUp = 60
const sweepPace = 9
const settlePace = 16

export function Reveal({ children }: { children: React.ReactNode }) {
  const stage = React.useRef<HTMLDivElement>(null)
  const sheet = React.useRef<HTMLDivElement>(null)
  const page = React.useRef<HTMLDivElement>(null)
  const rail = React.useRef<HTMLDivElement>(null)
  const beam = React.useRef<HTMLDivElement>(null)
  const grip = React.useRef<HTMLDivElement>(null)
  const glass = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const area = stage.current!, cover = sheet.current!, copy = page.current!, track = rail.current!, ray = beam.current!, handle = grip.current!
    const narrow = matchMedia("(max-width: 767.9px)"), still = matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0, height = 0, park = 0, stops: number[] = []
    let held = false, sweeping = false, cleared = false, at = 0, speed = 0, frame = 0, anchor = 0
    let drag: { offset: number; x: number; time: number } | null = null

    const measure = () => {
      const box = area.getBoundingClientRect()
      const columns = [...area.querySelector("[data-columns]")!.children].map(column => column.getBoundingClientRect()).filter(column => column.width)
      width = box.width
      height = box.height
      park = columns[0].left - box.left + 20
      stops = [park, ...columns.slice(1).map((column, index) => (columns[index].right + column.left) / 2 - box.left), width - park]
    }
    const edge = () => (at <= park ? 0 : at < park + catchUp ? ((at - park) * (park + catchUp)) / catchUp : at)
    const draw = (value: number) => {
      at = value
      if (narrow.matches) {
        cover.style.transform = `translateY(${at}px)`
        copy.style.transform = `translateY(${-at}px)`
        track.style.transform = `translateY(${at}px)`
        area.toggleAttribute("data-clear", cleared)
        return
      }
      const line = edge()
      cover.style.transform = `translateX(${line - width}px)`
      copy.style.transform = `translateX(${width - line}px)`
      track.style.transform = `translateX(${at}px)`
      ray.style.transform = `translateX(${line - at}px)`
      ray.style.opacity = String(Math.min(1, line / park))
      area.toggleAttribute("data-clear", line === 0)
      const share = Math.round((line / width) * 100)
      handle.setAttribute("aria-valuenow", String(share))
      handle.setAttribute("aria-valuetext", share ? `${share}% ordinary` : "Reduced")
    }
    const take = () => {
      cancelAnimationFrame(frame)
      if (held) return
      measure()
      const from = new DOMMatrix(getComputedStyle(track).transform)
      held = true
      area.dataset.held = ""
      draw(narrow.matches ? from.m42 : from.m41)
    }
    const glide = (aim: () => number, pace: number, done?: () => void) => {
      cancelAnimationFrame(frame)
      let last = performance.now()
      const step = (now: number) => {
        const time = Math.min(0.032, Math.max(0, (now - last) / 1000)), goal = aim()
        last = now
        const gap = at - goal, pull = (speed + pace * gap) * time, fade = Math.exp(-pace * time)
        speed = (speed - pace * pull) * fade
        const next = goal + (gap + pull) * fade
        if (Math.abs(next - goal) < 1 && Math.abs(speed) < 20) {
          speed = 0
          done?.()
          draw(goal)
          return
        }
        draw(next)
        frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }
    const bottom = () => Math.min(height, Math.max(0, innerHeight - area.getBoundingClientRect().top)) + 40
    const finish = () => {
      speed = 0
      cleared = true
      draw(narrow.matches ? bottom() : park)
    }
    const sweep = () => {
      sweeping = true
      take()
      area.toggleAttribute("data-clearing", true)
      if (still.matches) {
        const fade = { duration: 180, easing: "ease", fill: "forwards" } as const
        const leaving = [cover, track].map(part => part.animate({ opacity: [1, 0] }, fade))
        leaving[0].onfinish = () => {
          finish()
          leaving.forEach(animation => animation.cancel())
          track.animate({ opacity: [0, 1] }, fade).onfinish = event => (event.target as Animation).cancel()
        }
        return
      }
      glide(narrow.matches ? bottom : () => park, sweepPace, () => { cleared = true })
    }
    const scroll = () => {
      if (!drag && !sweeping && Math.abs(Math.max(0, scrollY) - anchor) >= nudge) sweep()
    }
    const settleAt = (goal: number) => {
      sweeping = goal === park
      anchor = Math.max(0, scrollY)
      area.toggleAttribute("data-clearing", sweeping)
    }
    const nearest = (value: number) => stops.reduce((best, stop) => (Math.abs(stop - value) < Math.abs(best - value) ? stop : best))

    const down = (event: PointerEvent) => {
      if (event.button || drag || narrow.matches) return
      event.preventDefault()
      take()
      handle.dataset.pointer = ""
      handle.focus({ preventScroll: true })
      const target = event.currentTarget as HTMLElement
      target.setPointerCapture(event.pointerId)
      drag = { offset: event.clientX - at, x: event.clientX, time: event.timeStamp }
      speed = 0
      area.toggleAttribute("data-clearing", false)
      area.dataset.drag = ""
    }
    const move = (event: PointerEvent) => {
      if (!drag) return
      const time = (event.timeStamp - drag.time) / 1000
      if (time > 0) speed = speed * 0.4 + ((event.clientX - drag.x) / time) * 0.6
      drag.x = event.clientX
      drag.time = event.timeStamp
      const x = event.clientX - drag.offset, end = width - park
      draw(x < park ? park + (x - park) * 0.15 : x > end ? end + (x - end) * 0.15 : x)
    }
    const up = (event: PointerEvent) => {
      if (!drag) return
      if (event.timeStamp - drag.time > 80) speed = 0
      drag = null
      delete area.dataset.drag
      const goal = nearest(at + speed * 0.12)
      settleAt(goal)
      if (still.matches) draw(goal)
      else glide(() => goal, settlePace)
    }
    const showRing = () => { delete handle.dataset.pointer }
    const key = (event: KeyboardEvent) => {
      showRing()
      const steps: Record<string, (index: number) => number> = { ArrowRight: index => index + 1, ArrowUp: index => index + 1, ArrowLeft: index => index - 1, ArrowDown: index => index - 1, Home: () => 0, End: () => stops.length - 1 }
      if (!steps[event.key]) return
      event.preventDefault()
      take()
      speed = 0
      const index = steps[event.key](stops.indexOf(nearest(at)))
      const goal = stops[Math.min(stops.length - 1, Math.max(0, index))]
      settleAt(goal)
      draw(goal)
    }
    const resize = () => {
      if (!held) return
      const index = stops.indexOf(nearest(at))
      cancelAnimationFrame(frame)
      measure()
      if (narrow.matches || sweeping) finish()
      else draw(stops[Math.min(index, stops.length - 1)])
    }
    const swap = () => {
      if (!held) return
      cancelAnimationFrame(frame)
      for (const part of [cover, copy, track, ray]) part.removeAttribute("style")
      sweeping = true
      measure()
      finish()
    }

    const grabs = [handle, ray]
    const drags = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]] as [string, EventListener][]
    grabs.forEach(part => drags.forEach(([name, listener]) => part.addEventListener(name, listener)))
    handle.addEventListener("keydown", key)
    handle.addEventListener("blur", showRing)
    narrow.addEventListener("change", swap)
    addEventListener("scroll", scroll, { passive: true })
    addEventListener("resize", resize)
    if (scrollY >= nudge) {
      take()
      sweeping = true
      finish()
    }
    return () => {
      cancelAnimationFrame(frame)
      grabs.forEach(part => drags.forEach(([name, listener]) => part.removeEventListener(name, listener)))
      handle.removeEventListener("keydown", key)
      handle.removeEventListener("blur", showRing)
      narrow.removeEventListener("change", swap)
      removeEventListener("scroll", scroll)
      removeEventListener("resize", resize)
    }
  }, [])

  React.useEffect(() => {
    let gone = false, stop = () => {}
    void import("./glass").then(({ shineSliver }) => {
      if (!gone && glass.current) stop = shineSliver(glass.current, stage.current!.parentElement!)
    })
    return () => { gone = true; stop() }
  }, [])

  return <div ref={stage} className={s.stage}>
    {children}
    <div ref={sheet} className={s.ordinary} inert aria-hidden="true"><div ref={page} className={s.page}>{children}</div></div>
    <div ref={rail} className={s.rail}>
      <div ref={beam} className={s.beam} aria-hidden="true" />
      <div ref={grip} className={s.handle} role="slider" tabIndex={0} aria-label="Compare with an ordinary interface" aria-valuemin={0} aria-valuemax={100} aria-valuenow={25}>
        <span aria-hidden="true">Ordinary</span><canvas ref={glass} /><span aria-hidden="true">Reduced</span>
      </div>
    </div>
  </div>
}

/** Seeded so server and client draw the same days. */
export function activity({ end, days, seed = 20261120, quiet = 0.14 }: { end: string; days: number; seed?: number; quiet?: number }) {
  let state = seed
  const random = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const last = Date.parse(end + "T00:00:00Z")
  return Array.from({ length: days }, (_, index) => {
    const back = days - 1 - index
    const date = new Date(last - back * 86400000)
    const weekend = date.getUTCDay() % 6 === 0
    const off = random() < (weekend ? 0.6 : quiet)
    const count = off ? 0 : Math.round(random() * (weekend ? 2 : 6) + (back % 31 < 4 ? 4 + random() * 8 : 0))
    return { date: date.toISOString().slice(0, 10), count }
  })
}

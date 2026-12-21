type Choice = { label: string; keywords?: readonly string[] }
type ChoiceGroup<T> = { label?: string; items: readonly T[] }

const fold = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

function wordMatch(word: string, text: string) {
  let index = text.indexOf(word)
  if (index === -1) return 0
  while (index !== -1) {
    if (index === 0 || !/[\p{L}\p{N}]$/u.test(text.slice(0, index))) return 2
    index = text.indexOf(word, index + 1)
  }
  return 1
}

function isSubsequence(needle: readonly string[], hay: string) {
  let index = 0
  for (const letter of hay) {
    if (letter === needle[index]) index++
    if (index === needle.length) return true
  }
  return false
}

export function groupChoices<T extends { group?: string }>(items: readonly T[]) {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const label = item.group ?? ""
    const group = groups.get(label)
    if (group) group.push(item)
    else groups.set(label, [item])
  }
  return [...groups].map(([label, entries]) => ({ label, items: entries }))
}

export function matchChoices<T extends Choice>(
  groups: readonly ChoiceGroup<T>[],
  query: string,
  subsequence = false,
) {
  const words = [...new Set(fold(query).split(/\s+/).filter(Boolean))]
  if (!words.length) return groups.map(group => ({ group, items: group.items.slice() }))

  const weight = words.length + 1
  const ranked = groups.flatMap(group => {
    const heading = fold(group.label ?? "")
    const matches = group.items.flatMap(item => {
      const label = fold(item.label)
      const context = [heading, ...(item.keywords ?? []).map(fold)]
      let score = 0
      for (const word of words) {
        const labelMatch = wordMatch(word, label)
        if (labelMatch) {
          score += weight ** 2 + (labelMatch === 2 ? weight : 0)
        } else {
          const contextMatch = Math.max(...context.map(field => wordMatch(word, field)))
          if (!contextMatch) return []
          score += contextMatch === 2 ? 1 : 0
        }
      }
      return [{ item, score }]
    }).sort((a, b) => b.score - a.score)
    return matches.length ? [{ group, items: matches.map(match => match.item), score: matches[0].score }] : []
  })

  if (ranked.length || !subsequence) return ranked
    .sort((a, b) => b.score - a.score)
    .map(({ group, items }) => ({ group, items }))

  const letters = [...fold(query).replace(/\s+/g, "")]
  return groups.flatMap(group => {
    const items = group.items.filter(item => isSubsequence(letters, fold([item.label, ...(item.keywords ?? [])].join(" "))))
    return items.length ? [{ group, items }] : []
  })
}

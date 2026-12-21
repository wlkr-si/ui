import type { Range } from "./range"

export type Member = { id: string; name: string; source: string; levels: string[]; range: Range; note: string }
export type Group = { id: string; title: string; members: Member[] }

const CLAUDE = ["low", "medium", "high", "xhigh", "max", "ultrathink"]
const ASTRA = ["low", "medium", "high", "xhigh", "max", "ultra", "persistent"]

export const TEAM: Group[] = [
  { id: "orchestrators", title: "Orchestrators", members: [
    { id: "o-opus", name: "Claude Opus 5.6", source: "Claude", levels: CLAUDE, range: { min: 1, max: 3 }, note: "Good for any job and the usual default. Slight edge on long builds and design-heavy work." },
    { id: "o-astra", name: "GPT-6.3 Astra", source: "Codex", levels: ASTRA, range: { min: 3, max: 6 }, note: "Good for any job. Slight edge on backend, infrastructure and deep debugging. Also a good pick when Claude usage is low." },
    { id: "o-neon", name: "Gemini Neon", source: "Antigravity", levels: ["low", "medium", "high", "xhigh"], range: { min: 2, max: 3 }, note: "Good for any job. Slight edge on performance and business automation. Also a good pick when Claude and Codex usage are low." },
  ] },
  { id: "top", title: "Top workers", members: [
    { id: "t-opus", name: "Claude Opus 5.6", source: "Claude", levels: CLAUDE, range: { min: 2, max: 5 }, note: "Great at nearly everything hard: architecture, complex code, risky changes, performance and reviews. Slight edge on visual design and front end." },
  ] },
  { id: "middle", title: "Middle workers", members: [
    { id: "m-sonnet", name: "Claude Sonnet 5.6", source: "Claude", levels: CLAUDE, range: { min: 0, max: 2 }, note: "Strong all-rounder for features, debugging and reviews. Slight edge on multi-file work that needs judgment." },
    { id: "m-sol", name: "GPT-6.2 Sol", source: "Codex", levels: ["low", "medium", "high", "xhigh", "max", "ultra"], range: { min: 1, max: 2 }, note: "Strong all-rounder for features, debugging and reviews. Slight edge on backend, scripts and terminal work." },
  ] },
  { id: "low", title: "Low-cost workers", members: [
    { id: "l-deepseek", name: "DeepSeek V4.1 Flash", source: "OpenCode Go", levels: ["low", "high", "max"], range: { min: 1, max: 1 }, note: "First choice for clear, well-scoped code: repetitive edits, routine features and simple bugs. No passwords or live accounts." },
    { id: "l-luna", name: "GPT-6 Luna", source: "Codex", levels: ["low", "medium", "high", "xhigh", "max"], range: { min: 0, max: 1 }, note: "Quick general help, handy for bulk sorting, extraction and text cleanup. Give tricky code to a higher tier." },
  ] },
]

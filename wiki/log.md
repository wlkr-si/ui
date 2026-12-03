# Log

- 2026-12-03: Shane chose to add page templates to wlkr/ui as a Templates section rebuilt from library components ("option 1"), starting with a dashboard. Source sketch copied to docs/templates/dashboard-sketch.html. See [templates.md](templates.md).
- 2026-12-03: Shane: the template takes the shape and structure of his sketch, not a pixel copy.
- 2026-12-03: Shane: he likes the Bach Bench charts as they are; bring them over and build on them (supersedes "wait until they stop changing" in #64 for the pieces the dashboard needs).
- 2026-12-03: Wiki started. Builders share one checkout on a wave branch; see [building-in-parallel.md](building-in-parallel.md).
- 2026-12-03: Models for this run come from `yoke`: DeepSeek V4.1 Flash, GPT-6.2 Sol, Claude Sonnet 5.5, Claude Haiku 5.5, four at once. Look-and-feel pieces go to Sonnet at high effort; plumbing to Sol.
- 2026-12-03: #86 landed (wlkr-si/ui@5e7ef0c). Finding: after builders add components, the running dev server returns 404 or 500 on component pages until it is restarted with .next/dev cleared. Finding: /components/button returns 500 in dev (React.Children.only in Button asChild) while the live site is fine; unresolved. Finding: at 375px /system is 4px too wide because the two Menu popups overflow.
- 2026-12-03: #105 (wlkr-si/ui@fae4716), #104 (wlkr-si/ui@5c7193b) and #85 (wlkr-si/ui@fadf2ec) landed. #85 added a surface-scrim role to lib/tokens.ts. Loose ends from the builders' reports filed as #107. GitHub issue links were filed late: the account's REST rate limit (5000 an hour) was already spent by other sessions when the run began.

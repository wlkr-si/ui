# Moving components to StyleX

Started 2026-12-15 on the `stylex/foundation` branch. Finished 2026-12-16: all 127 components are on StyleX, so this page is now a record of how it was done. The same day main shipped 0.32.0 (the site's new shape) from another session, so this work was renumbered 0.33.0 and main was merged in: its two new components and six changed ones were moved the same way, and its new pages were compared element by element with the live site, because site CSS that restyled components stopped applying (see "When a component styles another"). Every component in `registry/wlkr` moves from a `const styles` CSS string to `stylex.create`, with no visible change. Button was moved first and is the model. The rules for writing a StyleX component are in `docs/design-system.md` under "Building a component"; this page covers only the move.

## The goal is parity

The live site (ui.wlkr.si) is the old CSS version. The moved component must compute the same styles in every example, in dark and in light. This is a port, not a redesign: keep every size, colour, motion and state exactly as it was, even ones you would change.

Check it with the parity script, which compares every element inside the example previews on `/components/<slug>` against the live site:

```sh
node ~/hq/scratch/2026-12-15-stylex/parity.mjs <slug> --session parity-<slug>
```

It prints each element and property that differs and exits 0 when nothing does. Acceptable differences are rare and must be explained in your report:

- Elements that exist only locally because you changed the docs (a new example, an API row). The script only compares the example previews, so this should be uncommon.
- Animation names (ignored already) and values that compute the same but print differently.
- Hover, focus, pressed and open states are not covered by the script: read your old CSS rule by rule and make sure each one has a StyleX equivalent.

## How to move a component

1. Read the old CSS completely. List every selector and decide where each rule goes: the element it styles, a variant or size object, a state picked in JavaScript, `stylex.when.ancestor`, or the icon slot.
2. Replace class-name selectors with `stylex.props` on each element. Data attributes the component sets for its own styling become JavaScript conditions; keep `data-*` attributes that other code or tests read.
3. Move per-component CSS variables (`--wlkr-<slug>-*`) into the `local` object, unless the value must change at runtime (then a function style, or a custom property set in StyleX as Button does with `--wlkr-button-fill`).
4. Keyframes become `stylex.keyframes`. Pseudo-elements stay as `"::before"` and `"::after"` keys.
5. Props: omit `style`, add `xstyle?: LayoutStyles`, keep `className` added after StyleX's. If a demo, example or board passed `style` to change the look, add a real prop instead (Button gained `align`) and update the call sites in your own files.
6. Meta: add `@stylexjs/stylex` to `dependencies` and `https://ui.wlkr.si/r/stylex.json` to `registryDependencies`, document `xstyle`, and update any note that mentions classes or `style`.
7. Run your checks (below) and the parity script until both are clean.

## When a component styles another

Some old CSS reached into another component (`.wlkr-card` inside SidePanel, `.wlkr-tabs-bar` inside AppShell). That is exactly what StyleX forbids. Fix it at the boundary:

- If the parent only places the child, pass `xstyle`.
- If the parent changes how the child looks, add a prop to the child (a variant, a density, a tone) and use it. If the child is not in your batch, do not edit it: describe the prop you need in your report.

## Rules for workers

- You own only the files your brief lists. Never edit `tokens.stylex.ts`, `layout.ts`, `slots.css`, `button.tsx`, configs, `app/`, generated files, or another worker's component. If you need a token, a slot rule or a change elsewhere, stop and report it.
- Never commit, switch branches, stash, or start a dev server. The dev server runs on port 3211 with the StyleX watcher; your edits show up within a few seconds.
- Checks for your own files: `pnpm exec eslint <your files>`, `node scripts/tokens-lint.mjs` and `pnpm typecheck`. Errors in files you don't own belong to another worker: mention them, don't fix them.
- Use your own browser session name in the parity script (`--session parity-<slug>`), and never close sessions you didn't open.

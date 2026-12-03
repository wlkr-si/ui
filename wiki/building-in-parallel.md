# Building in parallel

As of 2026-12-03, several builders work in the one checkout on a wave branch (`templates/wave-N`), and the orchestrating thread integrates.

- A builder edits only the files its brief lists, normally `registry/wlkr/<slug>.tsx`, `registry/meta/<slug>.ts`, `components/demos/<slug>-demo.tsx`, `components/examples/<slug>/` and `components/system-boards/<slug>.tsx`.
- Builders never commit, switch branches, stash, or start a dev server. One dev server runs on port 3000, started by the orchestrating thread.
- Generated files (`registry.json`, `lib/catalog-*.ts`, `lib/system-boards.ts`, `registry/wlkr/tokens.css`, `public/r/`) are never edited by hand. To see a new component on the site run `node scripts/tokens-build.mjs && node scripts/registry-sync.mjs`; if it fails on another builder's half-written files, wait a moment and run it again.
- Check your own files with `pnpm exec eslint <your files>`, `node scripts/tokens-lint.mjs` and `pnpm typecheck`. Errors in files you do not own belong to another builder: report them, do not fix them.
- Browser checks: one headless job per builder (`agent-tools job new <client>`, then `agent-tools browser <job> ...`). Keep the job id in your own scratch folder and close only your own job. Never bulk-close jobs.
- The dev server can serve a stale stylesheet after many edits at once. If a measurement looks wrong, tell the orchestrating thread; it restarts the server.
- Dynamic `import()` with a template path fails in the production build here. The site uses the generated explicit imports.

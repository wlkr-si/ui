# For agents

Everything an agent needs is a plain file: a text index of the site, the registry as JSON, and one JSON file per item with its source inside.

Designing something for WLKR.SI? Read the guide to [Prism](https://board.wlkr.si/guide.md) first. It is the studio's design system, and wlkr/ui is the framework it is built with.

## llms.txt

[/llms.txt](/llms.txt) lists every component and block with a line on what it does and a link to its registry JSON. Start there.

## The registry

[/registry.json](/registry.json) is the whole catalog in the shadcn registry format. Each item is also served on its own at `/r/<name>.json`, with its files inline, so an agent can read the source before it installs anything.

## Install a component

In a project set up with the shadcn CLI, install any item by its address:

```sh
pnpm dlx shadcn@latest add https://ui.wlkr.si/r/button.json
```

Or add the namespace to `components.json` once:

```json
{
  "registries": {
    "@wlkr": "https://ui.wlkr.si/r/{name}.json"
  }
}
```

Then install by name:

```sh
pnpm dlx shadcn@latest add @wlkr/button
```

## Worth knowing

- Components land in `components/wlkr`. Stock shadcn parts they need come from shadcn itself.
- A component built on the [foundations](/system) brings the `theme` item with it, which holds the `--wlkr-*` token values.
- Every docs page has a Copy page button that puts the page on the clipboard as Markdown.
- Nothing here runs an agent or needs a key. These are static files.

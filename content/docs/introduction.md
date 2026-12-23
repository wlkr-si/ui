# Introduction

wlkr/ui is a set of React components you copy into your own project, drawn in one look: interfaces, reduced.

## What it is

wlkr/ui is a registry that works with the shadcn CLI. Each component is source you install with one command and then own. There is no runtime package to update and no account to make.

It is the framework under [Prism](https://board.wlkr.si), the WLKR.SI design system. Prism is the taste and the feeling. wlkr/ui is the parts.

The components built on the foundations read only `--wlkr-*` tokens. They switch between light and dark on their own, share one control scale so equal sizes line up, and draw as little as they can: space first, then a surface, and a line only where neither will do.

## How the site is organised

- **Docs** is this section: getting started, the foundations, the changelog, notes for agents, and three tools for pixel art, colour contrast and motion.
- **Components** lists every component, each with a live preview, its install line, examples, the API and the source.
- **Blocks** are whole pages and parts of pages built from the components, ready to install as a starting point.
- **Charts** shows the chart components, one tab per kind of chart.
- **Typeset** tunes long-form text on a live article and gives you the CSS.
- **Create** swaps the palette and keeps the rules, then gives you the theme.

## Where to start

1. Follow [Installation](/installation) to set up a project and add your first component.
2. Read the [foundations](/system) to see the tokens every component reads.
3. Browse [all components](/components) and take what you need.

Building with an agent? Point it at [For agents](/docs/agents).

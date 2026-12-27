# webapp-kit

> Purpose
>
> A starter kit that a new web app copies once: a look called Quiet, and components that follow it. For whoever starts an app, and
> whoever builds the kit.

**Status:** being built, and not ready to start an app from. The tokens, the six colours, the checks and 6 of the 30 components are
here: AppShell, PageHeader, Tabs, Button, IconButton and Tooltip. The copy script and the dashboard are still to come. **Last updated:** 2026-12-27.

- **Every part is a presumption.** An app starts with it, may change its own copy, and writes down why.
- **Vue 3, TypeScript, Vite and Tailwind CSS 4.** Most components start from [shadcn-vue](https://www.shadcn-vue.com), restyled, so
  the app owns the code.
- **Six colours for an app:** violet, green, emerald, blue, rose and graphite. Each meets WCAG AA in light and dark.

## Look at it

```console
cd web && npm ci && cd ..
make gallery      # every component in every state: http://localhost:5173/gallery.html
make prototype    # the mockup that the rest will be built from
```

This needs Node (`web/.node-version`), Python 3.15 with [uv](https://docs.astral.sh/uv/), and `make`.

## Fetch one component

An app that has the kit's styles can fetch one component. It commits its own work first, because whole files are replaced:

```console
npx shadcn-vue@2.9.0 add --overwrite johnmathews/webapp-kit/icon-button#<full commit>
git diff
```

[Fetching one component](docs/fetching.md) says what comes along and what does not.

## Where things are

| Path | What |
| --- | --- |
| `brand/design-system/` | Tokens, the six colours, fonts, and a card of rules for each component |
| `web/` | A small app that runs, with the components in `src/components/ui/` and the gallery |
| `registry.json` | The components that an app can fetch one by one |
| `scripts/` | The checks |
| `prototype/` | The mockup. A picture, not a source of code |
| `docs/` | [How to build a component](docs/components.md), [fetching](docs/fetching.md), and [why shadcn-vue](docs/adr/0001-start-from-shadcn-vue.md) |
| `journal/` | What happened, by date |

## Check it

`make check` runs everything that CI runs, except the browser tests. `make e2e` runs those.

Code and fonts from others: [web/THIRD_PARTY.md](web/THIRD_PARTY.md).

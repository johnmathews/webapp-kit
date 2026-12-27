# How to build a component

**Status:** active. **Last updated:** 2026-12-27. **Covers:** `web/src/components/ui/`, `web/src/gallery/`, `registry.json`,
`brand/design-system/`.

> Purpose
>
> The steps and the rules for adding a component to the kit, or changing one.

## 1. Steps

1. **Take the source** of the part from shadcn-vue, in the `reka-vega` style. Print it rather than installing it, because installing
   can replace the kit's Button. In `web/`: `npx shadcn-vue@2.9.0 view <part>`.
2. **Put it in its own folder** in `web/src/components/ui/`, with an `index.ts` that exports it.
3. **Restyle it in the source,** by the rules below.
4. **Write its card:** `brand/design-system/project/components/<Name>/`, with a `README.md` and a `preview.html`. Add the name to
   `brand/design-system/checks.json`.
5. **Add every state to the gallery,** and its tests beside the component in `__tests__/`.
   A component that fills a window goes into `web/src/gallery/FrameExample.vue`, at `/gallery.html?show=frame`.
6. **Add it to `registry.json`,** with its files, its packages and the kit's components that it needs.
7. Run `make check` and `make e2e`, and look at the gallery at 375px and on a wide screen, in light and dark.

**A small part that only other components use** (`sidebar`, `sheet`, `input`, `separator`, `skeleton`) has no card. It has its states in
the gallery, tests and a registry entry, and the card of the component that uses it says how it looks.

## 2. What changes in a part from shadcn-vue

- **Its names stay:** folders, exports, variants and colour names. Quiet is `ghost`, and remove is `destructive`. A part that is added
  later then fits.
- **Colours come from the tokens.** Tailwind's own palette is switched off, so `bg-red-500` paints nothing, and `make web` fails on it.
- **`primary` is a fill.** Text in the app's colour is `brand`, so `text-primary` becomes `text-brand`.
- **The focus ring is the global one.** Remove `outline-none` and every `focus-visible:ring-*`.
- **Sizes are the card's,** and at least 44px each way on a phone (`max-sm:`).
- **Name the properties that animate.** `transition-all` and `transition-colors` fade the focus ring in.
- **Less motion is one rule in `main.css`,** for every animation and transition. A part needs no `motion-reduce:` of its own.
- **A trigger has no `data-slot`.** With `as-child` it would overwrite the name of the control inside it.
- **Unavailable is `aria-disabled`,** and never the browser's `disabled`, which drops the focus.

## 3. Rules for the code

- **Import another component from `@/components/ui/`.** That path is right in the kit and in an app.
- **Name a needed component in full in `registry.json`:** `johnmathews/webapp-kit/button`. A bare `button` fetches shadcn-vue's own.

- **A component may stand anywhere.** Tooltip brings its own provider when none is around it, and PageHeader works outside AppShell.

## 4. Styles, colours and tokens

- `web/src/styles/shadcn.css` names the states that shadcn-vue's classes use, such as `data-open:` and `data-active:`. `tw-animate-css`
  gives `animate-in` and `slide-in-from-left`. Both are there so that a part which an app adds later works as it is.

- `npm run tokens`, in `web/`, writes `tokens.css`, the fonts and the gallery's colours from `brand/design-system/`. Never edit those by
  hand: `make web` compares them.
- `scripts/check_colours.py` measures the six colours in both themes, the main button under the pointer, and the chart colours.
- `scripts/check_design_system.py` and `scripts/design_preview.py` are copies from the `design-system` skill. Change them there.

## 5. The theme

`web/public/theme.js` puts `.dark` on the page before the first paint. It follows the system, unless `chooseTheme()` in
`web/src/lib/theme.ts` stored a choice on this device. An app calls that from its own settings page.

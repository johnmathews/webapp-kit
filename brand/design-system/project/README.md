# webapp-kit: the design system

> Purpose
>
> The look that a new app starts with, called Quiet, and the rules for using it. For whoever designs or builds a screen. The code
> of the components is in `web/src/components/ui/`.

**Status:** the look and its colours are complete. Of the 30 components, 6 are here: AppShell, PageHeader, Tabs, Button,
IconButton and Tooltip.

## 1. Quiet

- **Grey page, white cards.** A card stands out by its fill and a faint shadow, never by an outline, and never holds another card.
- **One colour marks what can be pressed.** Every other colour has one meaning.
- **Inter** for everything. IBM Plex Mono only for text that people copy.
- **Light and dark** follow the system, unless the person chose one on this device.
- **WCAG 2.2 AA** in both themes. A script measures it, and a browser test looks for faults.

## 2. The colour of an app

An app has one colour: violet, green, emerald, blue, rose or graphite. It changes seven tokens and nothing else: `brand`,
`brand-fill`, `on-brand`, `brand-tint`, `brand-on-tint`, `brand-solid` and `focus`. `../colourways.json` holds the six, and
`tokens.json` holds violet.

- **A state is a pale chip with a word.** It has no edge and no ×, and cannot be pressed. Green looks the same as "Done", and rose
  the same as "Overdue", so the shape has to tell them apart.
- **Links are underlined.** A graphite link has the colour of supporting text.
- **`brand` is for text, and `brand-fill` for a fill** with `on-brand` on it. On a dark card, text in `brand-fill` is far below 4.5:1.
- **The main button darkens under the pointer.** Brighter would drop white text below 4.5:1 on green and rose.

## 3. States

`good` is normal or finished, `attention` asks for a look, and `error-ink` is an error or a removal. Each has a pale ground with
`-tint` in its name, and always comes with words.

## 4. Explanations

- **No line that says what a page, a card or a chart is for.** A screen should be obvious without one. If it is not, change the title
  or the layout first.
- **What is still worth explaining goes in a tooltip,** such as how a figure is worked out. It opens from a small "i" beside the title, on
  hover, focus and press, because a phone has no hover. That is InfoHint, which is not built yet.
- **What a person must know before acting stays on the page.**

## 5. Charts

- One series is `category-1`, blue, in every app.
- Several take `category-1` to `category-5` in that order, which keeps neighbours apart for colour-blind people. The rest becomes
  "Other (3)" in `category-other`.
- A colour belongs to its item, and stays when a filter changes the chart. It never colours text.

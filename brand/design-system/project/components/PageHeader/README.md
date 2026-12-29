The top of a screen: its title and its one main button, then the controls for all of it.

## Use

- **Title:** `type-title-1`, in sentence case, and the only `h1`. 18px on a phone.
- **Main button:** one, at the right of the title. Other actions stand with what they act on.
- **No line that says what the screen is for.** The title and the content say it. What is still worth explaining goes in an InfoHint, a small "i" that opens a tooltip. InfoHint is not built yet, and PageHeader has no place for one yet.
- **Controls:** what works on the whole screen, such as a period switch. A table's search and filters belong to the table.

## Size

The row is 68px high, and 56px on a phone, the same as the top of the sidebar. A long title wraps, and the row grows.

## States

- **The row stays at the top** while the page scrolls. The controls scroll away.
- **On a phone** the row is `panel` with a `line` under it. On a wider screen it has the page's `canvas`.
- **Under 1024px** it leaves room for the Menu button.

## You provide

`title`, and if needed the `actions` slot and the `controls` slot. It stands first in the page, with no wrapper of its own around it: it stays at the top only for as long as what it stands in.

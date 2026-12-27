The frame around every signed-in screen: a sidebar of icons and words, one Menu button, and the page.

## Use

- For an app with three screens or more. One or two screens, or a public page, need no sidebar.
- **Sections** are a Lucide icon and one or two words. Space sets groups apart, with no headings.
- **The foot** holds the person's own rows: Profile, Settings and Sign out. Plain rows, never a menu under a name.
- **Exactly one section is current:** a `brand-tint` fill, `brand-on-tint` words and weight 650.

## Size

| Where | Sidebar | Rows |
| --- | --- | --- |
| From 1024px, beside the page | 232px, or 68px folded | 34px |
| Under 1024px, over the page | 288px, with at least 56px of the page in sight | 44px |

The page has 24px at its sides, and 16px on a phone. The sidebar is `panel` with a `line` at its right edge.

## States

- **Folded:** icons only, each in the place it had, with its name in a Tooltip. The device remembers it.
- **Over the page:** `shadow-pop`, over `scrim` at 40%. Picking a row closes it.
- **The Menu button** opens, folds and closes, and never moves. Over the page it shows an X, with no Tooltip, so that one Escape closes the sidebar. Its label says what a press does: "Menu", "Close the menu", "Show icons only", "Show the words".
- **M** does the same, except while somebody types, or in a dialog or a menu. **Escape** closes it over the page, and does nothing beside it.
- **On a window under 480px high,** such as a zoomed one, the sections and the foot scroll together.
- **Less motion** asked for: it is there at once.

## You provide

- `name`, and the app's mark in the `mark` slot, 24px square.
- `sections`, a list of groups, and `foot`. Each row has a `label` and an `icon`, with an `href` for a page or an `onSelect` for an action. Over the page, an action runs once the sidebar has closed.
- `current`: the `href` of the section on the screen.
- `@navigate="(href, event) => …"` in an app with a router: call `event.preventDefault()`, then go there. A press that opens a new tab does not arrive here. Without a handler, each row is an ordinary link.
- `:shortcut="false"` for a person who turned single-letter keys off. An app offers that choice in its settings (WCAG 2.1.4).
- The page: a PageHeader, then the content.

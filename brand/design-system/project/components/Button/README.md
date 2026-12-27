The button: one solid main button for each screen, an outline button for the rest, a quiet one beside another button, and a pale red one that removes something.

## Use

- **Main** (`default`): `brand-fill` with `on-brand` text. One on each screen or dialog: "Add a job", "Save changes".
- **Outline** (`outline`): `panel` with a `control-border` edge and `ink` text. Everything that is not the main action: "Download", "Restore".
- **Quiet** (`ghost`): no fill and no edge, in `brand`. Only beside another button: "Clear".
- **Remove** (`destructive`): `error-ink` on `error-tint`. One on each screen, at the foot of the page of the thing that it removes, never the main action. No other button is red.
- A label is a verb and its object, in sentence case. An icon stands left of it, at 16px.
- An action that is seldom needed is a text link, not a button.

`secondary`, `link` and the sizes other than `default` and `icon` exist so that a part from shadcn-vue still fits. Do not use them on a page.

## Size

34px high, `radius-sm`, 13.5px at weight 600. On a phone at least 44px high and wide, whatever its size.

## States

- **Under the pointer:** the main button darkens by a tenth. Brighter would drop white text below 4.5:1 on green and rose. Outline and quiet take a `tile` fill, and remove takes an `error-ink` edge.
- **Focus:** the solid 2px ring in `focus`, at a 2px offset.
- **Busy** (`busy`): full colour, and the label says what is happening: "Saving…", "Removing…". It is never faded, and a press does nothing.
- **Unavailable** (`disabled`): 40%, with the reason in words beside it. It stays in the Tab order, because the browser's own `disabled` drops the focus.

## You provide

The label, the action, and the icon if there is one. `type="submit"` in a form: the default is `button`. A `<button>` given with `as-child` sets its own type. `as="a"` with an `href` for a link that looks like a button.

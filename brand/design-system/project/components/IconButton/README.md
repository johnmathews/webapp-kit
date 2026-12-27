A square button that shows one icon and carries its meaning in a label for screen readers.

## Use

- For an action whose icon is understood at a glance and comes back often: close, previous and next, move up and down.
- **Quiet** (`ghost`, the default): no edge, in `ink-secondary`.
- **Outline** (`outline`): a `control-border` edge, for a button that stands alone beside fields.
- Not for an action that people meet once or rarely, such as "Sign out": use a Button with words.
- An icon from Lucide, never an emoji. A bar holds either icons or words, never both.

## Size

34px square with a 20px icon. On a phone 44px square.

## States

- **Its Tooltip** shows after 400ms under the pointer, and at once on the keyboard.
- **Under the pointer, and while what it opens is open** (`aria-expanded="true"`): a `tile` fill, and the icon in `ink`.
- **Focus, busy and unavailable:** as Button. A move at the end of a list is unavailable, so that the focus stays where it is.

## You provide

- `label`, always: a verb, or the thing that it opens. An action on one thing names it, as in "Move Notes up", because a list of buttons that are all called "Move up" says nothing.
- The icon, and the action.
- `tooltip`, only when the Tooltip should say more than the label: "Menu (M)". Otherwise it says the label. `side` moves it, and `:tooltip="false"` leaves it out.

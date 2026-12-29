A few words beside a control, while the pointer or the keyboard is on it.

## Use

- **The name of an icon.** IconButton brings its own, and so does a folded sidebar.
- **How far a button reaches,** when its word does not say: "Its jobs stay, without a room."
- Never for something that a person must know: a phone has no pointer to show it with. Put that on the page.
- Never for a control that already shows the same words.
- Never for the explanation behind a small "i". That is InfoHint, which is not built yet and also opens with a press.

## Look

`ink` with `on-ink` words, 13px at weight 600, `radius-sm`, 6px from the control and 8px from the edge of the window. At most 320px wide. No arrow. It fades in over 120ms, and does not print.

## States

- **Pointer:** after 400ms. Inside one `TooltipProvider`, the next one shows at once. AppShell has one around the whole app.
- **Keyboard:** at once. Focus that comes back after a mouse press shows none.
- **It goes** when the pointer or the focus leaves, with a press, and with Escape. The pointer may move onto it.

## You provide

`Tooltip` around a `TooltipTrigger as-child` with the control, and a `TooltipContent` with the words. The control keeps its own name: the tooltip only describes it.

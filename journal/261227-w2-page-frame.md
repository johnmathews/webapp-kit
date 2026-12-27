# The page frame: AppShell, PageHeader, Tabs and Tooltip

> Purpose
>
> Records what the second step built, the choices made on the way, and what the tests found.

## 1. What is here

- **Components:** AppShell, PageHeader, Tabs and Tooltip, each with a card.
- **Small parts:** `sidebar`, `sheet`, `input`, `separator` and `skeleton`, from shadcn-vue and restyled. All 23 parts of `sidebar` are
  kept, so that something an app adds later fits.
- **Styles:** `shadcn.css` and `tw-animate-css`, which parts with an opening animation need, one rule for less motion, the names of
  shadcn-vue's sidebar colours, and a new token, `scrim`, which dims the page.
- **The gallery** shows the frame in a whole window, at `/gallery.html?show=frame`.

## 2. Choices

- **Two Menu buttons in one place.** Over the page the sidebar is a modal dialog, so a button under it cannot be pressed. The sidebar
  has its own, in the same place, and a person sees one button that never moves.
- **The page scrolls, and not a box inside it.** The title's row is `sticky`. The browser's own bars then shrink on a phone.
- **No router in the kit.** A row is a link. AppShell passes the press on, and the app's router takes it.
- **The panel takes the focus when it opens,** and not its first button. That button would show its tooltip, and the first Escape would
  close the tooltip only.
- **M can be switched off,** because WCAG 2.1.4 asks for that with a single-letter key. It does nothing in a field, a dialog or a menu.
- **IconButton brings its own Tooltip.** Forgetting one was the likely mistake.
- **The pointer may move onto a tooltip,** as WCAG 1.4.13 asks.
- **The mark under an open tab is in the app's colour.** It was not in the mockup.

## 3. What the tests found

- `data-slot` on a trigger overwrote the name of the control inside it, so a check that looked for buttons would have skipped those.
- A test for "M does nothing while somebody types" pressed M twice, and two wrong presses undid each other. Each press now has its own
  test. It was found by breaking the code on purpose.

- An independent review found that Escape left the sidebar open after a mouse press on Menu: the X showed its tooltip, and Escape closed
  that. The test had opened the sidebar with M. The X now has no tooltip.
- The review also found that `default-open` won over what the device remembers, and that forced colours hid the mark of the open tab.

## 4. For later steps

- **Dialog** uses `scrim`, and FilterPanel uses `sheet`.
- **TextField** builds on `input`, and has to settle how an unavailable field looks and behaves.
- **The copy script** has to bring `web/src/test/`, which the components' tests use.

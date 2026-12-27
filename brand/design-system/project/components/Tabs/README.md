A row of names that shows one part of a page at a time.

## Use

- For two to five parts of one page that are read one at a time, such as Settings.
- A choice that changes a setting is a SegmentedControl. Another page is a section in the sidebar.
- **Names** are one or two words in sentence case.
- **Upright** (`orientation="vertical"`), for the left side of a wide dialog.

## Look

- A name alone, with no box: 14px at weight 600 in `ink-secondary`, 44px high, 24px apart, on a `line` under the whole row.
- **Open:** `ink`, with a 3px `brand` mark on that line. Its weight stays the same, so nothing moves.
- **Under the pointer:** `ink`.
- **On a phone** the names wrap to a second line. They never scroll sideways.

A tab is never unavailable: leave it out. `default` and `line`, the two variants of shadcn-vue, look the same here.

## Keyboard

Tab goes to the open name, and again to its part. The arrow keys, Home and End open the others.

## You provide

- `v-model` with the value of the open tab. The app keeps it in the address, so that a link, a reload and Back work.
- `TabsList` with an `aria-label`, a `TabsTrigger` for each tab, and a `TabsContent` with the same `value`.

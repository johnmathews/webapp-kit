# Explanations go in a tooltip

> Purpose
>
> Records why PageHeader lost its `lede`, and where an explanation goes instead.

- **The rule:** no line on the page says what a page, a card or a chart is for. Such lines clutter a screen, and a
  screen should be obvious without them. What is still worth explaining goes in a tooltip.
- **PageHeader has no `lede` any more.** It was one or two sentences that said what the screen holds, so it was such a line.
- **InfoHint will hold the explanations.** It is planned for the step with Banner, Toast and EmptyState. PageHeader then needs a place
  for one beside the title.
- **The browser test for paper** compared the title with the lede. It now compares the title with the list.

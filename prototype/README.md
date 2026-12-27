# The prototype

> Purpose
>
> The interactive mockup that the kit's look was picked from. Components that are not built yet take their look from it.

An invented app, "Home Upkeep", in plain JavaScript: `proto.js` draws the sidebar, `pages.js` the dashboard and the table, and
`proto.css` holds the look. It uses the kit's own tokens. All its data is invented.

`make prototype` builds its two generated files and prints the address to open.

- **It is a picture, not a source of code.** The components are written on shadcn-vue's parts, in `web/src/components/ui/`.
- **A finished component wins** where the two differ. The last one that is built removes this folder.
- `pages.js` can also draw options that were not picked: `arrange: 'b'`, `chart: 'b'`, and `filter: 'b'` or `'c'`.

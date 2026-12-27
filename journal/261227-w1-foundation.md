# The foundation, Button and IconButton

> Purpose
>
> Records what the first step built, what the first fetch from GitHub showed, and what the review found.

## 1. What is here

The tokens, the six colours, the checks, CI, a small Vue app with a gallery, Button and IconButton. The look was picked from a mockup,
which is now in `prototype/`.

## 2. Fetching from GitHub

shadcn-vue 2.9.0 was tried from this repository, with a scratch app that lacked the component:

| Question | Answer |
| --- | --- |
| Does a fetch at a full commit work? | Yes. Button's files arrived identical, its packages were installed, and a page that uses it built |
| What was missing at first? | The `@/` alias in the root `tsconfig.json`. The command reads it only there, and stopped with "resolvedPaths: Required" |
| Without `--overwrite`, when the file exists? | It asks. With nobody to answer it stops, changes nothing and reports success |
| With `--overwrite`? | The whole file is replaced, and the app's own change is gone from it |
| Does a failure say so? | Yes, with exit code 1 |
| Where does a needed component come from? | `main`. IconButton at the branch's commit looked for Button there |

## 3. Choices made on the way

- **Names from shadcn-vue stay,** also for variants that the kit does not use, so that a part an app adds later still fits.
- **Unavailable is `aria-disabled`,** as in Library. Button therefore stops the press itself: a click, a middle click on a link,
  Enter and Space, and Up and Down when a menu hangs from it. Other arrow keys still scroll the page and move through a toolbar.
- **The main button's colour under the pointer is in one place,** `main.css`, and the colour check reads it from there.
- **The gallery is a page of its own,** `gallery.html`. The build starts from `index.html`, so the gallery cannot reach production.

## 4. What the tests and the review found

- A button with a very short label was narrower than 44px on a phone.
- An unavailable button still opened a menu from the keyboard.
- `chooseTheme()` did nothing when the browser's storage was off.
- The check for raw colours let `border-t-red-500` and `fill="black"` through.

## 5. For later steps

- **The copy script** also has to bring `scripts/design_preview.py`, because `npm run tokens` needs it, and has to cut the gallery's
  colours down to the chosen one.
- **Parts with an opening animation** need shadcn-vue's own small stylesheet and `tw-animate-css`. Neither is here yet.
- **IconButton gets a Tooltip** once that exists.

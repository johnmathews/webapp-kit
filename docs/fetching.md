# Fetching one component

**Status:** active. **Last updated:** 2026-12-27. **Covers:** `registry.json`.

> Purpose
>
> How an app that already copied the kit takes one component from it later, and what to look at afterwards.

## 1. How

Nothing updates by itself. The app commits its own work, and then, in its web folder:

```console
npx shadcn-vue@2.9.0 add --overwrite johnmathews/webapp-kit/icon-button#<full commit>
git diff
```

- **It replaces whole files.** Read the difference, and put back the changes that the app wants to keep.
- **`--overwrite` is needed** for an agent or in CI. Without it the command asks before it replaces a file, and with nobody to answer it
  stops there and still reports success.

## 2. What comes along

- **The components that it needs,** at their newest. IconButton brings Button and Tooltip from `main`, even when IconButton itself comes from an
  older commit.
- **The packages that it needs,** which are installed.

## 3. What does not

- **The styles and the tokens,** in `web/src/styles/`. A change that needs a new one says so in its commit.
- **The card** in `brand/design-system/project/components/`. Copy it by hand.
- **The tests and the gallery's examples.**

## 4. If the command fails

shadcn-vue calls registries experimental, so the version is fixed. If it does not work, copy the component's folder from
`web/src/components/ui/` by hand, with those of the components that it imports.

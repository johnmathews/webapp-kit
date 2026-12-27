# ADR 0001: Start the components from shadcn-vue

**Status:** accepted, 2026-12-27.

## Context

Almost every new app will use these components. They need tested keyboard and focus behaviour, and an app must be able to change its
own copy.

## Decision

21 of the 30 components start from the source of shadcn-vue, which is Vue code on Reka UI and Tailwind. The kit restyles that source and
keeps its names. The other nine have no match there, or, for the charts, one that uses another chart library.

## Why

- **The app owns the code.** An exception is an edit, not an option that a package has to support.
- **Reka UI supplies the behaviour,** so it is not written by hand for each component.
- **An app that needs more,** such as a calendar, has a place to get it that fits.
- **Its command can fetch one component from a GitHub repository,** so a fix can travel to an app that copied the kit.

## Not chosen

- **A styled library,** such as Vuetify or PrimeVue: its look fights the kit's.
- **A versioned package:** each app's exception would become an option to maintain.
- **Reka UI alone:** more to write by hand, for the same behaviour.

## Consequences

- Nothing updates by itself. An app reads the difference and decides.
- The kit keeps variants that it does not use itself, such as `secondary`, so that later parts fit.
- shadcn-vue calls registries experimental, so the version of its command is fixed.

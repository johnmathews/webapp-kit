# webapp-kit

A starter kit that a new web app copies once. [README.md](README.md) says what it is and how far it is.

## Where things are

| Question | Place |
| --- | --- |
| How is a component built or changed? | `docs/components.md`. Read it before touching `web/src/components/ui/` |
| How should it look and behave? | Its card in `brand/design-system/project/components/`, and `brand/design-system/project/README.md` |
| What should a component that is not built yet look like? | `prototype/` (`make prototype`) |
| How does an app fetch one component? | `docs/fetching.md` |
| Why was something decided? | `docs/adr/` and `journal/` |
| What is the plan? | `docs/specs/2026-12-27-webapp-kit.md` in `johnmathews/policies`, which is private |

## Commands

- `make check`: everything CI runs, except the browser tests
- `make e2e`: the browser tests, in Chromium and in WebKit
- `make gallery`: every component in every state
- `cd web && npm run tokens`: write the generated files after a change to the tokens

## Rules

- **This repository is public,** and John's plan and evidence are private. Take nothing from them that names a private app or a person.
- **A look that John has not seen** starts as a mockup and waits for John's pick.
- **Every component** has a card, its states in the gallery, tests, and an entry in `registry.json`.
- **All data is invented.** The app in the examples is Home Upkeep.

## Shipping

- **Lands by:** pull request, squashed
- **Who merges:** the agent, once `ci-ok` and an independent review pass. A visible change that John has not seen waits for John
- **Environments:** none. Apps copy from `main`

## Issues

- Tracker: GitHub. The build itself is tracked in `johnmathews/policies` #10

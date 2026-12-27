.PHONY: check lint types test design web e2e gallery cards prototype

check: lint types test design web ## Everything CI runs, except the browser tests

lint: ## Style and format of the Python
	uv run ruff check .
	uv run ruff format --check .

types: ## Static types of the Python
	uv run mypy

test: ## Tests of the scripts, with the coverage floor
	uv run coverage run -m pytest -q
	uv run coverage report

design: ## Tokens, cards, colourways and chart colours
	python3 scripts/check_design_system.py --selftest
	python3 scripts/design_preview.py --selftest
	python3 scripts/check_design_system.py brand/design-system --complete
	uv run python scripts/check_colours.py

web: ## The web app: generated files, lint, types, tests and build
	cd web && npm run tokens:check && npm run colours:check
	cd web && npm run lint && npm run format:check
	cd web && npm run test:coverage && npm run build

e2e: ## The browser tests, in Chromium and in iPhone Safari's engine
	cd web && npm run test:e2e

gallery: ## Every component in every state, at http://localhost:5173/gallery.html
	cd web && npm run dev

cards: ## The design system's cards, as a page to open
	python3 scripts/design_preview.py brand/design-system

prototype: ## The mockup that the look was picked from
	python3 scripts/design_preview.py brand/design-system --tokens-css prototype/tokens.css \
		--dark-selector '[data-theme="dark"]' --font-base ../brand/design-system/project/fonts
	(printf 'window.COLOURWAYS = ' && cat brand/design-system/colourways.json) > prototype/colourways.js
	@echo "Open file://$(CURDIR)/prototype/index.html"

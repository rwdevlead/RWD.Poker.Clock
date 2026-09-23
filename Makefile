.DEFAULT_GOAL := help

# Determine npm command
NPM := npm

.PHONY: help
help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

.PHONY: install
install: ## Install project dependencies
	$(NPM) install

.PHONY: dev
dev: ## Start Vite local development server
	$(NPM) run dev

.PHONY: build
build: ## Typecheck and build production application bundle
	$(NPM) run build

.PHONY: test
test: ## Run unit tests with Vitest (headless)
	$(NPM) run test

.PHONY: test-watch
test-watch: ## Run unit tests in interactive watch mode
	$(NPM) run test:watch

.PHONY: lint
lint: ## Run TypeScript type checks
	$(NPM) run lint

.PHONY: preview
preview: ## Preview the production application build locally
	$(NPM) run preview

.PHONY: audit
audit: build ## Run Lighthouse quality audit on production bundle
	npx lighthouse http://localhost:4173/ --chrome-flags="--headless" --view

.PHONY: clean
clean: ## Remove build artifacts and temporary files
	rm -rf dist node_modules/.vite

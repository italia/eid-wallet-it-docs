# Local execution of the GitHub Actions checks.
# `make` and `make ci` run the pull-request checks, including clarity.
# Individual targets match the workflow jobs.

SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c

ROOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))
VENV_PY := $(ROOT)/env/bin/python
PY := $(if $(wildcard $(VENV_PY)),$(VENV_PY),$(shell command -v python3 2>/dev/null || command -v python 2>/dev/null))
PLANTUML_JAR := $(ROOT)/utils/plantuml/plantuml-1.2025.2.jar
CLARITY_CHANGED := $(ROOT)/.clarity-changed.txt
BASE ?= $(shell git -C "$(ROOT)" rev-parse --abbrev-ref --symbolic-full-name @{upstream} 2>/dev/null)

.DEFAULT_GOAL := ci

.PHONY: help ci deps clarity labels build html doc8 \
	links svg-pdf pdf-version plantuml remote-flow-qr \
	handbooks oas lint-html-css clean-ci

help:
	@echo "Local CI for the IT-Wallet Technical Specifications"
	@echo
	@echo "  make / make ci          Run the pull-request checks, including clarity"
	@echo "  make deps               Install Python dependencies from requirements-dev.txt"
	@echo "  make clarity            Editorial clarity index"
	@echo "  make labels             Sphinx labels and xref check (tox -e labels)"
	@echo "  make build              doc8 and Sphinx HTML build with warnings as errors"
	@echo "  make html               Sphinx HTML build into html/en and html/it"
	@echo "  make doc8               RST style check"
	@echo "  make links              Lychee link check"
	@echo "  make svg-pdf            SVG/PDF figure references and ShellCheck of utils/"
	@echo "  make pdf-version        PDF figures must be version 1.5"
	@echo "  make plantuml           Validate PlantUML sources"
	@echo "  make remote-flow-qr     Compare remote-flow QR figures with the included text"
	@echo "  make handbooks          Handbook JSON Schema validation"
	@echo "  make oas                Spectral lint of OpenAPI 3 specifications"
	@echo "  make lint-html-css      HTMLHint and Stylelint on official_resources"
	@echo
	@echo "Clarity compares against BASE (default: upstream, else origin/eudiw, else HEAD~1)."
	@echo "Override with: make clarity BASE=origin/eudiw"
	@echo "Python: $(PY)"

ci: clarity labels build links svg-pdf pdf-version plantuml remote-flow-qr handbooks oas lint-html-css

deps:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	"$(PY)" -m pip install -r "$(ROOT)/requirements-dev.txt"
	"$(PY)" -m pip install tox pyzbar pycairo rlPyCairo

clarity:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	@base="$(BASE)"; \
	if [ -z "$$base" ]; then \
	  if git -C "$(ROOT)" rev-parse --verify origin/eudiw >/dev/null 2>&1; then \
	    base=origin/eudiw; \
	  elif git -C "$(ROOT)" rev-parse --verify HEAD~1 >/dev/null 2>&1; then \
	    base=HEAD~1; \
	  fi; \
	fi; \
	if [ -n "$$base" ]; then \
	  merge_base=$$(git -C "$(ROOT)" merge-base HEAD "$$base" 2>/dev/null || echo "$$base"); \
	  { git -C "$(ROOT)" diff --name-only "$$merge_base" HEAD; \
	    git -C "$(ROOT)" diff --name-only; \
	    git -C "$(ROOT)" diff --name-only --cached; } | sort -u > "$(CLARITY_CHANGED)"; \
	else \
	  : > "$(CLARITY_CHANGED)"; \
	fi; \
	echo "Clarity changed-from $$base:"; \
	cat "$(CLARITY_CHANGED)"; \
	"$(PY)" "$(ROOT)/.github/scripts/clarity_index.py" --changed-from "$(CLARITY_CHANGED)"

labels:
	@command -v tox >/dev/null 2>&1 || (echo "Error: tox not found. Run make deps"; exit 1)
	cd "$(ROOT)" && tox -e labels

build:
	@command -v tox >/dev/null 2>&1 || (echo "Error: tox not found. Run make deps"; exit 1)
	cd "$(ROOT)" && tox -e build

html:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	cd "$(ROOT)" && "$(PY)" -m sphinx -b html -d html/en/doctrees docs/en html/en
	cd "$(ROOT)" && "$(PY)" -m sphinx -b html -d html/it/doctrees docs/it html/it

doc8:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	cd "$(ROOT)" && "$(PY)" -m doc8 --ignore D001,D002,D003,D004 docs

links:
	@command -v lychee >/dev/null 2>&1 || (echo "Error: lychee not found"; exit 1)
	cd "$(ROOT)" && lychee --config lychee.toml 'docs/**/*.rst' 'docs/**/*.md' 'handbooks/**/*.md'

svg-pdf:
	@if command -v shellcheck >/dev/null 2>&1; then \
	  cd "$(ROOT)" && shellcheck utils/*.sh; \
	elif command -v docker >/dev/null 2>&1; then \
	  docker run --rm -v "$(ROOT):/mnt" -w /mnt koalaman/shellcheck:stable utils/*.sh; \
	else \
	  echo "Error: shellcheck not found"; \
	  exit 1; \
	fi
	cd "$(ROOT)" && bash utils/check_svg_pdf.sh

pdf-version:
	@command -v pdfinfo >/dev/null 2>&1 || (echo "Error: pdfinfo not found. Install poppler-utils"; exit 1)
	cd "$(ROOT)" && bash utils/check_pdf_version.sh 1.5 docs/en/images/pdf docs/it/images/pdf

plantuml:
	@command -v java >/dev/null 2>&1 || (echo "Error: java not found"; exit 1)
	@test -f "$(PLANTUML_JAR)" || (echo "Error: missing $(PLANTUML_JAR)"; exit 1)
	@outdir=$$(mktemp -d); \
	fail=0; \
	while IFS= read -r -d '' file; do \
	  echo "Checking $$file"; \
	  if ! java -Djava.awt.headless=true -jar "$(PLANTUML_JAR)" -checkonly -failfast2 -o "$$outdir" "$$file"; then \
	    echo "FAILED: $$file"; \
	    fail=1; \
	  fi; \
	done < <(find "$(ROOT)/docs" -name '*.puml' -type f -print0 | sort -z); \
	rm -rf "$$outdir"; \
	if [ "$$fail" -ne 0 ]; then \
	  echo "One or more PlantUML files failed validation"; \
	  exit 1; \
	fi; \
	echo "All PlantUML files validated successfully"

remote-flow-qr:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	@"$(PY)" -c "import pyzbar, PIL, svglib, reportlab" 2>/dev/null || (echo "Error: QR check needs pyzbar, pillow, svglib, reportlab, and system libzbar0"; exit 1)
	@command -v pdftoppm >/dev/null 2>&1 || (echo "Error: pdftoppm not found. Install poppler-utils"; exit 1)
	cd "$(ROOT)" && "$(PY)" utils/check_remote_flow_qr.py

handbooks:
	@test -n "$(PY)" || (echo "Error: python3 not found"; exit 1)
	@"$(PY)" -c "import jsonschema" 2>/dev/null || (echo "Error: jsonschema not available. Run make deps"; exit 1)
	@found=0; \
	while IFS= read -r -d '' makefile; do \
	  found=1; \
	  dir=$$(dirname "$$makefile"); \
	  echo "make in $$dir"; \
	  $(MAKE) -C "$$dir"; \
	done < <(find "$(ROOT)/handbooks" -type f -name Makefile -print0); \
	if [ "$$found" -eq 0 ]; then \
	  echo "No Makefiles under handbooks/"; \
	fi

oas:
	@command -v wget >/dev/null 2>&1 || (echo "Error: wget not found"; exit 1)
	@if command -v spectral >/dev/null 2>&1; then \
	  spectral_cmd=spectral; \
	elif command -v npx >/dev/null 2>&1; then \
	  spectral_cmd="npx --yes @stoplight/spectral-cli"; \
	else \
	  echo "Error: spectral not found. npm install -g @stoplight/spectral-cli"; \
	  exit 1; \
	fi; \
	cd "$(ROOT)" && wget -q https://github.com/italia/api-oas-checker-rules/releases/latest/download/spectral.yml -O /tmp/it-wallet-spectral.yml; \
	fail=0; \
	files=$$(grep -Rl --include='*.yaml' --include='*.yml' --include='*.json' '^openapi: 3\.' "$(ROOT)/docs" || true); \
	if [ -z "$$files" ]; then \
	  echo "No OpenAPI 3.x files found, skipping Spectral."; \
	  exit 0; \
	fi; \
	for file in $$files; do \
	  echo "Linting $$file"; \
	  if ! $$spectral_cmd lint "$$file" -e utf8 -D -r /tmp/it-wallet-spectral.yml -v; then \
	    echo "Spectral found errors in $$file"; \
	    fail=1; \
	  fi; \
	done; \
	if [ "$$fail" -ne 0 ]; then \
	  exit 1; \
	fi

lint-html-css:
	@command -v npx >/dev/null 2>&1 || (echo "Error: npx not found"; exit 1)
	@test -f "$(ROOT)/.htmlhintrc.json" || (echo "Error: .htmlhintrc.json not found"; exit 1)
	@test -f "$(ROOT)/.stylelintrc.json" || (echo "Error: .stylelintrc.json not found"; exit 1)
	@html_files=$$(find "$(ROOT)/official_resources" -name '*.html' -type f); \
	if [ -z "$$html_files" ]; then \
	  echo "No HTML files found to lint"; \
	else \
	  echo "$$html_files" | while read -r file; do \
	    echo "Checking $$file"; \
	    npx --yes htmlhint "$$file" --config "$(ROOT)/.htmlhintrc.json" || exit 1; \
	  done; \
	fi
	@css_files=$$(find "$(ROOT)/official_resources" -name '*.css' -type f); \
	if [ -z "$$css_files" ]; then \
	  echo "No CSS files found to lint"; \
	else \
	  echo "$$css_files" | while read -r file; do \
	    echo "Checking $$file"; \
	    npx --yes stylelint "$$file" --config "$(ROOT)/.stylelintrc.json" || exit 1; \
	  done; \
	fi

clean-ci:
	rm -f "$(CLARITY_CHANGED)"
	rm -rf "$(ROOT)/html" "$(ROOT)/_build/labels"

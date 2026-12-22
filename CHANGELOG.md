# Changelog

All notable changes to the **BRACODEV** (`BDEV`) GitHub profile repository are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Optional: keep adding new projects under `04 · Selected Production Work` and refresh screenshots/links as `braco.dev` evolves.

## [v2.0.0] - 2026-12-22

**Commit:** `f3de63b44ce1273e6cec973b0e1139c9cf50b412`

### Added
- Official brand manual backups inside `brand/` (Markdown, HTML, dark/light PDFs in EN/ES, and `BrandManual.astro`).
- Local brand-aligned SVG assets (`assets/header-wave.svg`, `assets/divider.svg`).
- Bilingual profile documentation (`README.md` and `README.es.md`) with cross-language links.
- Automated CI workflow (`.github/workflows/docs-check.yml`) running `markdownlint-cli2` and `lychee` on pushes, pull requests, weekly schedule, and manual dispatch.
- Link-checking and Markdown linting configurations (`lychee.toml` and `.markdownlint-cli2.jsonc`).
- Repository standards and agent guide (`LICENSE`, `AGENTS.md`, `.editorconfig`, `SECURITY.md`, `CONTRIBUTING.md`, `.github/dependabot.yml`).

### Changed
- Redesigned the profile around **BRACODEV (`BDEV`)** tokens (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`), unified badge styling, and numbered sections (`01`–`04`).
- Added **MTH Happiness** and **MegaCreativo** Product Owner entries under `Selected Production Work`.

### Fixed
- Resolved `lychee.toml` verbosity configuration (`verbose = "info"`).
- Fixed `markdownlint-cli2` violations (`MD012` multiple blank lines and `MD047` trailing newlines) across `README.md`, `README.es.md`, and `AGENTS.md`.

## [v1.2.0] - 2026-12-22

**Commit:** `7c2bc067cc6b1d68b0273e053fdca9a2393631a2`

### Added
- Official brand manual backups inside `brand/` (Markdown, HTML, dark/light PDFs in EN/ES, and `BrandManual.astro`).
- Local brand-aligned SVG assets (`assets/header-wave.svg`, `assets/divider.svg`).
- Bilingual profile documentation (`README.md` and `README.es.md`) with cross-language links.
- Updated `AGENTS.md` guide aligned to official brand tokens (`#09090b`, `#18181b`, `#22d3ee`, `#a855f7`), typography, and profile rules.
- Initial CI workflow setup for documentation quality.

### Changed
- Refactored `README.md` to center **BRACODEV (`BDEV`)** identity, unify all `shields.io` badges to the official palette, and number sections `01`–`04`.
- Added **MTH Happiness** and **MegaCreativo** Product Owner entries to `Selected Production Work`.

## [v1.1.0] - 2026-12-15

**Commit:** `4360663d2f65c0dfd2e005a3efdb7268f56c54f8`

### Changed
- Adopted a more minimalist layout with fewer badges once the **BRACODEV** brand direction was defined.
- Improved visual hierarchy and readability across the profile README.

## [v1.0.0] - 2026-12-06

**Commit:** `935107d37330fbd9e99014f5711c282c0a823da9`

### Added
- Initial GitHub profile `README.md` baseline prior to formalizing the **BRACODEV** brand manual.
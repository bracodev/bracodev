# 🎨 Brand Guidelines — BRACODEV (`BDEV` / `bracodev`)

## 1. 🌐 Identity & Ecosystem

* **Primary brand:** BRACODEV (`BDEV` / `bracodev`)
* **Domain & website:** `https://braco.dev` (bilingual routes `/es` and `/en`, including `/open-source`, `/portfolio`, and `/blog`)
* **Open Source & AI ecosystem:** `https://github.com/bracodev-ia` and `https://github.com/bracodev`
* **Official emails:** `hi@braco.dev` and `dev@braco.dev`

---

## 2. 🎨 Official Color Palette (`https://braco.dev/es`)

### ⚡ Primary Colors & Accents
* **Primary color / Accent (`--accent` / `--color-primary`):** `#22d3ee` (hover `#06b6d4`)
* **Dim accent (`--accent-dim`):** `rgba(34, 211, 238, 0.1)`
* **Secondary accent (`--accent-purple`):** `#a855f7`
* **Primary gradient (`--gradient-1`):** `linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)`

### ✍️ Text & State Colors
* **Primary text (`--text-primary` / `--color-text`):** `#fafafa` (`#f4f4f5` in modals)
* **Secondary text (`--text-secondary` / `--color-text-secondary`):** `#a1a1aa`
* **Muted text (`--text-muted`):** `#71717a` (`#52525b` for placeholders)
* **Semantic feedback:** `#34d399` (success) and `#f87171` (error)

### 🌑 Dark Backgrounds & Surfaces
* **Primary background (`--bg-primary` / `--color-bg`):** `#09090b`
* **Surface / Cards (`--bg-card` / `--color-surface`):** `#18181b`
* **Elevated surface / Modal (`--bg-modal`):** `#121215`
* **Translucent glass (`--bg-glass`):** `rgba(24, 24, 27, 0.7)`
* **Main border (`--border` / `--color-border`):** `#27272a`
* **Subtle border (`--border-subtle`):** `#1f1f23`

### ☀️ Light Backgrounds & Surfaces (`@media print` Exception)
* **Paper background:** `#ffffff`
* **Neutral borders:** `#d1d5db`
* **Body ink:** `#111827` and `#374151`
* **Print accent:** `#0e7490`

---

## 3. 📋 Roles & CSS Variables Table (Full-Width Band)

* **Section presentation:** full-width band over `--color-bg` (`#09090b`) to contrast with alternating `--color-surface` (`#18181b`) bands
* **Roles & variables**
  * 🌑 Primary background: `--bg-primary` / `--color-bg` (`#09090b`) — base site background, navbar, and primary views
  * 🃏 Surface / Cards: `--bg-card` / `--color-surface` (`#18181b`) — project cards, skills, sections, and modals
  * 🪟 Modal / Elevated surface: `--bg-modal` (`#121215`) — interior surface of contact modals
  * 🧊 Translucent glass: `--bg-glass` (`rgba(24, 24, 27, 0.7)`) — backdrop-blur surfaces
  * 📐 Main border: `--border` / `--color-border` (`#27272a`) — card outlines, outline buttons, and dividers
  * 🪞 Subtle border: `--border-subtle` (`#1f1f23`) — discreet frames on glass cards
  * ✍️ Primary text: `--text-primary` / `--color-text` (`#fafafa`) — headings, titles, and high-contrast copy
  * 📝 Secondary text: `--text-secondary` (`#a1a1aa`) — descriptions, paragraphs, and nav links
  * 🌫️ Muted text: `--text-muted` (`#71717a`) — secondary metadata, footers, and numbering
  * ⚡ Primary color / Accent: `--accent` / `--color-primary` (`#22d3ee`) — primary CTAs, active accents, hover, and focus
  * 💧 Dim accent: `--accent-dim` (`rgba(34, 211, 238, 0.1)`) — subtle backgrounds for badges and buttons
  * 🟣 Secondary accent: `--accent-purple` (`#a855f7`) — gradients, secondary orbs, and footer divider
  * 🌈 Primary gradient: `--gradient-1` (`linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)`) — animated top bar on cards and accents
  * ✅ / ❌ Semantic feedback: `#34d399` / `#f87171` — form success and error states

### 🧩 Token Rules

* **Base declaration:** include `--accent-purple: #a855f7;` inside `:root`.
* **Priority:** use canonical tokens (`--bg-*`, `--border*`, `--text-*`, `--accent*`) in new components.
* **Compatibility:** keep `--color-*` aliases only for legacy stylesheets.
* **Card unification:** use a single base card class with a gradient top bar on hover, a `#22d3ee` border, and deep elevation shadow.
* **Inner bottom border:** callouts and emphasis cards use `box-shadow: inset 0 -4px 0 0` (cyan in `🧩 Token Rules`, error in `🚫 What NOT to Do`).
* **Color chips (`.color-chip`):** hex/rgba codes in swatches, rules, cards, and governance use the represented color as background with `#ffffff` or `#09090b` text based on contrast; the roles table keeps plain text.

---

## 4. ✨ Visual System, Typography & Assets (Full-Width Surface Band)

* **Full-width hero:** edge-to-edge header with cyan/purple blurred orbs and `--gradient-1` top bar.
* **Dark cards (`.bdev-card--dark`):** `#050507` background to contrast over the surface band for typography, video effects, and assets.
* **Typography**
  * Primary sans: `Inter` (`-apple-system, BlinkMacSystemFont, sans-serif`)
  * Monospace: `JetBrains Mono` (`'Fira Code', monospace`)
* **Video-validated effects**
  * Card hover lift, `--gradient-1` top bar, and `#22d3ee` glow
  * Badges with cyan dot and soft hover glow
  * Links that expand their `gap` on hover
* **Official assets (Absolute URLs)**
  * Horizontal logo: `https://braco.dev/logo.webp`
  * Mark / Avatar (`512x512`): `https://braco.dev/logo-square.webp`
  * Hero: `https://braco.dev/hero.webp`
  * Open Graph: `https://braco.dev/og-image.webp`

---

## 5. 📣 Brand Usage & What NOT to Do (Full-Width BG Band)

* **Equal-height paired cards:** both cards (`💻 Web, Print & Banners` and `🚫 What NOT to Do`) share the `.bdev-card--dark` surface, numbering (`03` and `04`), and inner bottom border.
* **💻 Web, Print & Banners:** dark theme, glassmorphism, `#22d3ee` focus, light `@media print` strictly for ink savings, and `#22d3ee` + `#a855f7` lighting on banners.
* **🚫 What NOT to Do:** do not mix incompatible card styles, do not break dark mode or contrast, do not use `#22d3ee` in long paragraphs, and do not swap fonts, domains, or official emails.
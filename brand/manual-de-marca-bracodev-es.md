# 🎨 Manual de Marca — BRACODEV (`BDEV` / `bracodev`)

## 1. 🌐 Identidad y Ecosistema

* **Marca principal:** BRACODEV (`BDEV` / `bracodev`)
* **Dominio y sitio web:** `https://braco.dev` (rutas bilingües `/es` y `/en`, incluyendo `/open-source`, `/portfolio` y `/blog`)
* **Ecosistema Open Source e IA:** `https://github.com/bracodev-ia` y `https://github.com/bracodev`
* **Correos oficiales:** `hi@braco.dev` y `dev@braco.dev`

---

## 2. 🎨 Paleta Cromática Oficial (`https://braco.dev/es`)

### ⚡ Colores Primarios y Acentos
* **Color primario / Acento (`--accent` / `--color-primary`):** `#22d3ee` (hover en `#06b6d4`)
* **Acento tenue (`--accent-dim`):** `rgba(34, 211, 238, 0.1)`
* **Acento secundario (`--accent-purple`):** `#a855f7`
* **Gradiente principal (`--gradient-1`):** `linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)`

### ✍️ Colores de Texto y Estados
* **Texto principal (`--text-primary` / `--color-text`):** `#fafafa` (`#f4f4f5` en modales)
* **Texto secundario (`--text-secondary` / `--color-text-secondary`):** `#a1a1aa`
* **Texto tenue (`--text-muted`):** `#71717a` (`#52525b` en placeholders)
* **Feedback semántico:** `#34d399` (éxito) y `#f87171` (error)

### 🌑 Fondos y Superficies Dark
* **Fondo principal (`--bg-primary` / `--color-bg`):** `#09090b`
* **Superficie / Tarjetas (`--bg-card` / `--color-surface`):** `#18181b`
* **Superficie elevada / Modal (`--bg-modal`):** `#121215`
* **Cristal translúcido (`--bg-glass`):** `rgba(24, 24, 27, 0.7)`
* **Borde principal (`--border` / `--color-border`):** `#27272a`
* **Borde sutil (`--border-subtle`):** `#1f1f23`

### ☀️ Fondos y Superficies Claras (Excepción `@media print`)
* **Fondo de papel:** `#ffffff`
* **Bordes neutros:** `#d1d5db`
* **Texto de lectura:** `#111827` y `#374151`
* **Acento impreso:** `#0e7490`

---

## 3. 📋 Tabla de Roles y Variables CSS (Banda Full-Width)

* **Presentación de sección:** banda *full-width* sobre `--color-bg` (`#09090b`) para contrastar con las secciones alternadas en `--color-surface` (`#18181b`)
* **Roles y variables**
  * 🌑 Fondo principal: `--bg-primary` / `--color-bg` (`#09090b`) — fondo base del sitio, navbar y vistas principales
  * 🃏 Superficie / Tarjetas: `--bg-card` / `--color-surface` (`#18181b`) — tarjetas de proyectos, skills, secciones y modales
  * 🪟 Modal / Superficie elevada: `--bg-modal` (`#121215`) — superficie interior de modales de contacto
  * 🧊 Cristal translúcido: `--bg-glass` (`rgba(24, 24, 27, 0.7)`) — superficies con desenfoque de fondo
  * 📐 Borde principal: `--border` / `--color-border` (`#27272a`) — contornos de tarjetas, botones outline y divisores
  * 🪞 Borde sutil: `--border-subtle` (`#1f1f23`) — marcos discretos en tarjetas con efecto cristal
  * ✍️ Texto principal: `--text-primary` / `--color-text` (`#fafafa`) — títulos, encabezados y contenido de alta legibilidad
  * 📝 Texto secundario: `--text-secondary` (`#a1a1aa`) — descripciones, párrafos y enlaces de navegación
  * 🌫️ Texto tenue: `--text-muted` (`#71717a`) — metadatos secundarios, pie de página y numeración
  * ⚡ Color primario / Acento: `--accent` / `--color-primary` (`#22d3ee`) — botones primarios, acentos activos, hover y foco
  * 💧 Acento tenue: `--accent-dim` (`rgba(34, 211, 238, 0.1)`) — fondos sutiles de insignias y botones
  * 🟣 Acento secundario: `--accent-purple` (`#a855f7`) — gradientes, orbes secundarios y divisor del footer
  * 🌈 Gradiente principal: `--gradient-1` (`linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)`) — línea superior animada en tarjetas y remates
  * ✅ / ❌ Feedback semántico: `#34d399` / `#f87171` — estados de éxito y error en formularios

### 🧩 Regla de Tokens

* **Declaración base:** incluir `--accent-purple: #a855f7;` en `:root`.
* **Prioridad:** usar tokens canónicos (`--bg-*`, `--border*`, `--text-*`, `--accent*`) en componentes nuevos.
* **Compatibilidad:** mantener `--color-*` solo para hojas heredadas.
* **Unificación de cards:** aplicar una sola clase base con línea degradada superior en hover, borde `#22d3ee` y sombra profunda.
* **Borde inferior interno:** los callouts/tarjetas con borde de énfasis usan `box-shadow: inset 0 -4px 0 0` (cian en `🧩 Regla de Tokens`, error en `🚫 Qué NO Usar`).
* **Chips de color (`.color-chip`):** los códigos hex/rgba en swatches, reglas, tarjetas y gobernanza llevan el color representado como fondo y texto blanco (`#ffffff`) o negro (`#09090b`) según contraste; en la tabla de roles se conservan en texto plano.

---

## 4. ✨ Sistema Visual, Tipografía y Activos (Banda Full-Width Surface)

* **Hero full-width:** cabecera de ancho completo con orbes difuminados cian/morado y línea superior `--gradient-1`.
* **Cards oscuras (`.bdev-card--dark`):** fondo `#050507` para contrastar sobre la banda surface en tipografía, efectos del video y activos.
* **Tipografía**
  * Sans principal: `Inter` (`-apple-system, BlinkMacSystemFont, sans-serif`)
  * Monoespaciada: `JetBrains Mono` (`'Fira Code', monospace`)
* **Efectos validados en video**
  * Hover en cards con elevación, línea superior `--gradient-1` y halo `#22d3ee`
  * Badges con punto cian y glow suave al interactuar
  * Enlaces que amplían su `gap` al pasar el cursor
* **Activos oficiales (URLs absolutas)**
  * Logo horizontal: `https://braco.dev/logo.webp`
  * Isotipo / Avatar (`512x512`): `https://braco.dev/logo-square.webp`
  * Hero: `https://braco.dev/hero.webp`
  * Open Graph: `https://braco.dev/og-image.webp`

---

## 5. 📣 Usos de la Marca y Qué NO Usar (Banda Full-Width BG)

* **Cards pareadas de igual altura:** ambas tarjetas (`💻 Web, Impresiones y Banners` y `🚫 Qué NO Usar`) comparten superficie oscura `.bdev-card--dark`, numeración (`03` y `04`) y borde inferior interno.
* **💻 Web, Impresiones y Banners:** dark theme, glassmorphism, foco `#22d3ee`, `@media print` claro solo para ahorro de tinta e iluminación `#22d3ee` + `#a855f7` en banners.
* **🚫 Qué NO Usar:** no mezclar estilos de card incompatibles, no romper el modo oscuro ni el contraste, no usar `#22d3ee` en párrafos largos y no cambiar fuentes, dominios o correos oficiales.

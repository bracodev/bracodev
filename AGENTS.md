# AGENTS.md — BRACODEV GitHub Profile

## Objetivo

Mantener el perfil de GitHub (`README.md` y `README.es.md`) como una carta de presentación técnica bilingüe, sobria y alineada al manual oficial de marca **BRACODEV** (`BDEV` / `bracodev`) disponible en `brand/`.

## Principios de diseño

- **Marca primero** — Posicionar **BRACODEV (`BDEV`)** junto a **Brayan Rincón**, manteniendo consistencia entre ambos idiomas.
- **Jerarquía sobre cantidad** — Menos es más; cada bloque, badge o enlace debe aportar valor directo.
- **Estética dark mode oficial** — Usar exclusivamente la paleta de `https://braco.dev` definida en `brand/manual-de-marca-bracodev-en.md`.
- **Assets locales autocontenidos** — Usar `./assets/header-wave.svg` y `./assets/divider.svg`, evitando importaciones externas o CSS inline bloqueado por GitHub.
- **Paridad bilingüe** — Mantener sincronizados `README.md` (inglés) y `README.es.md` (español), enlazados mutuamente de forma relativa.

## Paleta oficial de marca

| Rol | Token | Valor | Uso en el perfil |
| :--- | :--- | :--- | :--- |
| Fondo principal | `--bg-primary` | `#09090b` | Fondo de SVGs y `labelColor` de badges |
| Superficie / tarjetas | `--bg-card` | `#18181b` | Fondo principal de badges y capas de ola |
| Superficie elevada | `--bg-modal` | `#121215` | Referencia para activos derivados |
| Borde principal | `--border` | `#27272a` | Contornos de hero SVG y divisores |
| Borde sutil | `--border-subtle` | `#1f1f23` | Separaciones secundarias en activos |
| Texto principal | `--text-primary` | `#fafafa` | Títulos y texto de alto contraste |
| Texto secundario | `--text-secondary` | `#a1a1aa` | Subtítulos y descripciones en SVGs |
| Texto atenuado | `--text-muted` | `#71717a` | Metadatos y separadores |
| Acento primario | `--accent` | `#22d3ee` | CTA principal (`braco.dev`), íconos y gradientes (hover `#06b6d4`) |
| Acento secundario | `--accent-purple` | `#a855f7` | Gradiente (`linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)`) y acentos alternados |
| Feedback semántico | — | `#34d399` / `#f87171` | Estados de éxito y error |

Tipografía oficial para activos gráficos: `Inter` (`-apple-system, BlinkMacSystemFont, sans-serif`) y `JetBrains Mono` (`'Fira Code', monospace`).

## Activos oficiales de marca

- SVG local del encabezado: `./assets/header-wave.svg`
- SVG local separador: `./assets/divider.svg`
- Logo horizontal: `https://braco.dev/logo.webp`
- Avatar / marca (`512x512`): `https://braco.dev/logo-square.webp`
- Hero: `https://braco.dev/hero.webp`
- Open Graph: `https://braco.dev/og-image.webp`

## Estructura permitida

1. **Header** — `./assets/header-wave.svg` enlazando a `https://braco.dev`, identidad (`BRAYAN RINCÓN` / `BRACODEV (BDEV)` + tagline), selector cruzado de idioma (`README.md` ↔ `README.es.md`), navegación a `braco.dev` (`/en` o `/es`: Blog, Open Source, Portfolio) y 5 badges `flat-square` dentro de la paleta oficial (`braco.dev`, `hi@braco.dev`, `@bracodev-ia`, `LinkedIn`, `GitLab`).
2. **`01` · Core Focus** — Tabla de 2 columnas (`Area` | `Architecture & Execution`) con 4 áreas clave.
3. **`02` · AI & Open-Source Ecosystem (`@bracodev-ia`)** — Lista curada de herramientas, skills y setups bajo `https://github.com/bracodev-ia` con enlace al hub en `braco.dev`.
4. **`03` · Core Stack** — Fila única centrada de `skillicons.dev` con `perline=9&theme=dark`.
5. **`04` · Selected Production Work** — Lista curada de 4 a 6 proyectos/roles con enlace, descripción concisa de una línea y etiquetas en backticks, cerrando con el enlace al portafolio completo.
6. **Footer** — Una sola línea de disponibilidad, marca `BRACODEV` y enlaces reales (`braco.dev`, `hi@braco.dev`, `dev@braco.dev`).

## Prohibido añadir o modificar

- Usar colores fuera de la paleta oficial (como `#ff5e14` o `#FC6D26` en badges).
- Reemplazar el SVG local de marca por `capsule-render`, tarjetas de estadísticas extra, `Profile Views` o códigos QR.
- Incluir atributos HTML `style="..."` (GitHub los elimina al sanitizar el Markdown).
- Usar `#22d3ee` en párrafos largos o mezclar fuentes, dominios o correos distintos a `braco.dev`, `hi@braco.dev` y `dev@braco.dev`.
- Importar fuentes externas o imágenes `.webp` dentro de archivos `.svg`.
- Duplicar la línea de disponibilidad, repetir etiquetas de tecnología o dejar corchetes sin URL.
- Subir archivos de entorno/sistema como `.directory`, `.DS_Store` o configuraciones de IDE.
- Superar 10 badges en una sola sección o añadir GIFs decorativos.

## Flujo de actualización y validación

1. **Actualizar contenido** — Editar `README.md` y replicar el cambio en `README.es.md` (incluyendo rutas `/en/...` y `/es/...`).
2. **Agregar proyecto** — Usar el formato `- **[Nombre](URL)** — Descripción concisa <br/>`Tech A` · `Tech B`` (sin corchetes si no tiene URL).
3. **Validar documentación** — Confirmar que pasen `npx --yes markdownlint-cli2` y `lychee --config lychee.toml README.md README.es.md AGENTS.md`.
4. **Commits** — Usar Conventional Commits con emoji al inicio y descripción breve por archivo modificado.

## Archivos del repositorio

- `README.md` y `README.es.md` — Perfil bilingüe de GitHub.
- `assets/` — SVGs oficiales en uso (`header-wave.svg`, `divider.svg`).
- `brand/` — Manuales de marca en Markdown, HTML, PDF (dark/light, EN/ES) y componente `BrandManual.astro`.
- `LICENSE` — Licencia MIT con copyright de Brayan Rincón (`BRACODEV`).
- `lychee.toml`, `.markdownlint-cli2.jsonc` y `.github/workflows/docs-check.yml` — Verificación automática de enlaces y estilo Markdown.

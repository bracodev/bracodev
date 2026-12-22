# AGENT.md — braco dev GitHub Profile

## Objetivo
Mantener el README del perfil como una carta de presentación minimalista, sobria y enfocada a CV técnico, preservando los elementos identitarios del header.

## Principios de diseño
- **Jerarquía sobre cantidad** — Menos es más. Cada elemento debe justificar su presencia.
- **Estética dark mode** — Colores: `#09090b`, `#18181b` (fondo), acentos en cian `#22d3ee` o naranja `#ff5e14`.
- **Badges uniformes** — Usar `flat-square` para tablas del stack, `for-the-badge` para skills.
- **Elementos preservados del header** — Capsule Render, Profile Views, Available for Hire, QR LinkedIn.
- **Sin elementos decorativos adicionales** — No añadir más imágenes o GIFs animados más allá de los establecidos.

## Estructura permitida (máx 7 secciones)

1. **Header** (PRESERVAR) — Capsule Render + roles + value prop + badges de redes + Profile Views + Available for Hire + QR LinkedIn
2. **Tech Stack** — Tabla 4 columnas (Backend, Frontend, Databases, Cloud & DevOps)
3. **What I Do** — Tabla 2 columnas (Role | Focus)
4. **Featured Projects** — Lista curada de 4-6 proyectos con descripción de una línea
5. **Skills** — Título de sección + badges centrados (sin subtítulos por categoría)
6. **Disponibilidad** — Línea mínima (no más de 1-2 frases)
7. **Footer** — "Built with code · 2011 - 2026"

## Paleta de colores para badges

| Propósito | Color | Hex |
|-----------|-------|-----|
| Acentos principales (Cloud, Architecture, AI) | Cyan | `#22d3ee` |
| Tecnologías principales (Laravel, Vue, AWS) | White logo, color nativo | — |
| Enlaces (LinkedIn, GitHub, GitLab, Email) | Nativo según plataforma | — |

## Elementos obligatorios del header

```html
<h1 align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=22d3ee&height=200&section=header&text=Brayan%20Rinc%C3%B3n&fontSize=60&animation=fadeIn&fontAlignY=35" />
</h1>
```

Incluir siempre:
- Badges de LinkedIn, GitLab, GitHub, Email (estilo `for-the-badge`)
- Profile Views (komarev.com)
- Available for Hire
- QR Code de LinkedIn

## Prohibido añadir
-超过 40 badges en una sola sección
- Nuevas tarjetas de estadísticas adicionales a Profile Views
- Bloques de texto grandes en secciones de skills
- Emojis多余的
- Imágenes decorativas o GIFs animados adicionales
- Secciones como "Let's Work Together" con texto redundante

## Cómo actualizar

1. **Agregar nueva tecnología** — Añadir badge en la tabla de Tech Stack manteniendo el estilo flat-square
2. **Agregar proyecto** — Añadir a Featured Projects con formato: `[Nombre](URL) — Descripción · Tech`
3. **Actualizar disponibilidad** — Editar la línea bajo "*Open to...*"

## Notas
- Este archivo sirve como guía para mantener consistencia visual
- El README debe renderizarse correctamente en GitHub dark mode
- Evitar usar CSS personalizado o HTML que el sanitizador de GitHub bloquee
# BRACODEV Landing - Documentación Técnica

## Estructura de Archivos

```
docs/
├── index.html        # Landing page completa
├── css/
│   └── style.css     # Todos los estilos
├── js/
│   └── main.js       # Animaciones GSAP + Lenis
└── LEEME.md          # Este archivo
```

## Tecnologías Usadas

| Librería | Versión | Fuente |
|----------|---------|--------|
| GSAP | 3.13.0 | cdnjs |
| GSAP ScrollTrigger | 3.13.0 | cdnjs |
| Lenis | 1.3.11 | jsDelivr |
| Fonts | - | Google Fonts |

## Tokens de Diseño

### Colores (CSS Custom Properties)

```css
--color-bg: #09090b          /* Fondo principal - zinc-950 */
--color-surface: #18181b     /* Superficie - zinc-900 */
--color-primary: #22d3ee    /* Primary accent - cyan-400 */
--color-text: #fafafa       /* Texto principal - zinc-50 */
--color-text-secondary: #a1a1aa  /* Texto secundario - zinc-400 */
--color-border: #27272a     /* Borde - zinc-800 */
```

### Tipografía

- **Sans**: Inter (400, 500, 600, 700, 800)
- **Mono**: JetBrains Mono (400, 500)

## Animaciones GSAP por Sección

| Sección | Efecto | Detalle |
|---------|--------|---------|
| **Hero** | Timeline secuencial | Banner → Nombre → Roles → Tagline → Badge → Links |
| **Tech Stack** | Fade + Slide | Cada card entra con delay escalonado (0.1s) |
| **Experience** | Scroll rows | Cada fila entra secuencialmente (0.15s delay) |
| **AI Section** | Efecto espejo | Primera card desde izquierda, segunda desde derecha |
| **Projects** | Stagger | Las 4 cards entran con 0.12s de diferencia |
| **Skills** | Scale + Opacity | Entrada escalonada con efecto back.out |
| **Contact** | Fade + Scale | Contenido entra con scale desde 0.95 |

## Scroll Suave (Lenis)

- Duración: 1.2s
- Easing: `Math.min(1, 1.001 - Math.pow(2, -10 * t))`
- Orientación: Vertical
- Sincronizado con GSAP ScrollTrigger

## Progressive Enhancement

- **Sin JavaScript**: La página es completamente funcional
- **Reduced Motion**: Las animaciones se deshabilitan
- **Slow connection**: Los recursos CDN tienen fallback

## Scripts Incluidos

### CDN (carga en head)
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js"></script>
```

### JS (carga al final)
```html
<script src="js/main.js"></script>
```

---

# Por Validar

## Antes de Publicar

1. **Links externos**: Verificar que todos los enlaces a proyectos funcionen
   - [ ] https://timhortons.com.pa
   - [ ] https://kuentro.com
   - [ ] https://flexpark.es
   - [ ] https://digersogroup.com
   - [ ] https://linkedin.com/in/bracodev
   - [ ] https://gitlab.com/bracodev
   - [ ] https://github.com/bracodev
   - [ ] mailto:brayan262@gmail.com

2. **Banner de Capsule Render**: Verificar que la imagen se cargue correctamente

3. **Responsive**: Probar en móvil (375px) y escritorio (1440px)
   - [ ] Sin scroll horizontal
   - [ ] Botones táctiles de al menos 44px
   - [ ] Nav visible y funcional

4. **Accesibilidad**:
   - [ ] Contraste WCAG AA
   - [ ] Navegación por teclado
   - [ ] Screenshots lectura de contenido

5. **Rendimiento**:
   - [ ] Tiempo de carga < 3s
   - [ ] CDN accesibles

## Pendientes

- [ ] Dominio propio configurado
- [ ] OG Image (1200x630) para social sharing
- [ ] Favicon en múltiplos tamaños
- [ ] Sitemap.xml
- [ ] Robots.txt

---

## Cómo Publicar

### Opción 1: Netlify Drop
1. Ir a https://app.netlify.com/drop
2. Arrastrar la carpeta `docs/`
3. El sitio estará vivo en segundos
4. Configurar dominio propio si se desea

### Opción 2: GitHub Pages
1. Crear repositorio GitHub
2. Subir los archivos a la rama `gh-pages` o folder `/docs`
3. Activar GitHub Pages en Settings

### Opción 3: Hosting propio
1. Subir contents de `docs/` al servidor
2. Configurar Nginx/Apache
3. SSL con Let's Encrypt

---

**Fecha de creación**: 2026-12-03
**Versión**: 1.0.0
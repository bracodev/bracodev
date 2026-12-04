## Development

Start the dev server on port 4040:

```
npx astro dev
```

The dev server includes HMR — changes recompile automatically. Runs on port 4040.

### Server Management

- `npx astro dev stop` — Stop the server
- `npx astro dev status` — Check if running
- `npx astro dev logs` — View logs

### Build for Production

```
npx astro build
```

Output goes to `dist/` (configured for GitHub Pages at `/bracodev`)

## Routes Structure

All pages use dynamic `[lang]` routing with `/bracodev/{en,es}/` prefix:

| Route | Description |
|-------|-------------|
| `/bracodev/` | Redirects to `/bracodev/en` |
| `/bracodev/{lang}` | Home page |
| `/bracodev/{lang}/portfolio` | Portfolio |
| `/bracodev/{lang}/blog` | Blog listing |
| `/bracodev/{lang}/blog/{slug}` | Blog post |

### Links Pattern

All internal links MUST include the language prefix:
- ✅ `/bracodev/en/portfolio`
- ❌ `/portfolio` (missing language)

## Stack

- **Framework**: Astro 5.x
- **UI**: Vue 3 (via @astrojs/vue)
- **Styling**: CSS with Custom Properties
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

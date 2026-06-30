# KevCastor Blog Template

A minimal, content-first blog template built with **SvelteKit 5** and **Vite**. It ships as a static site (no backend, no database) with client-side search, category filtering, light/dark themes, and a simple JS-based content source — ideal as a starting point for a personal tech blog.

## Features

- 📝 **Static content** — articles live in a single JS file, no CMS or database required
- 🔍 **Client-side search & filtering** — by title, tag, or category
- 🏷️ **Categories** — `Dev`, `Cloud`, `IA` out of the box, each with its own accent color
- 🌗 **Light / dark theme** toggle, driven by CSS custom properties
- 📖 **Article reading progress bar**
- 🔗 **Related articles** suggestions on each post
- ⚡ Prerendered as a fully static site via `@sveltejs/adapter-static`

## Tech stack

| | |
|---|---|
| Framework | [SvelteKit](https://kit.svelte.dev/) 2 / [Svelte](https://svelte.dev/) 5 (runes) |
| Build tool | [Vite](https://vitejs.dev/) 5 |
| Adapter | [`@sveltejs/adapter-static`](https://kit.svelte.dev/docs/adapter-static) (static HTML/JS/CSS output) |
| Styling | Plain CSS with custom properties (no UI framework) |

## Project structure

```
src/
├── app.css                          # global styles
├── app.html                         # HTML shell
├── lib/
│   ├── components/
│   │   ├── SiteHeader.svelte        # logo, nav, search bar, theme toggle
│   │   ├── SiteFooter.svelte        # footer brand + social links
│   │   ├── CategoryChips.svelte     # category filter pills
│   │   ├── FeaturedCard.svelte      # large "featured" article card
│   │   ├── PostCard.svelte          # article card used in the grid
│   │   └── ReadingBar.svelte        # scroll progress bar on article pages
│   ├── data/
│   │   └── posts.js                 # all article metadata + body content
│   ├── stores/
│   │   ├── theme.svelte.js          # current theme (direction/mode)
│   │   └── ui.svelte.js             # search query + active category
│   └── theme.js                     # color palettes, fonts, CSS variable builder
└── routes/
    ├── +layout.svelte               # applies theme variables, renders header/footer
    ├── +page.svelte                 # home page (featured post + article grid)
    ├── about/+page.svelte           # about page
    └── articles/[id]/+page.svelte   # single article page
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- npm (or pnpm/yarn, adapting commands accordingly)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site is served at `http://localhost:5173` with hot reload.

### Production build

```bash
npm run build
```

This generates a fully static site in the `build/` directory (thanks to `adapter-static`), which you can deploy to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3, etc.).

### Preview the production build

```bash
npm run preview
```

## Customization

### 1. Branding (name, logo, tagline)

Edit [`src/lib/components/SiteHeader.svelte`](src/lib/components/SiteHeader.svelte) and [`src/lib/components/SiteFooter.svelte`](src/lib/components/SiteFooter.svelte):

- Replace `Your Blog Name` and the tagline text.
- Replace the `/uploads/your-logo.jpeg` image paths with your own logo/avatar. Static assets should be placed in a `static/` folder at the project root (e.g. `static/uploads/your-logo.jpeg`) — SvelteKit serves anything in `static/` from the site root.
- Update the `GitHub` / `LinkedIn` / `RSS` links (currently placeholder `href="/"`).

### 2. Theme colors & fonts

All design tokens live in [`src/lib/theme.js`](src/lib/theme.js):

- `PALETTES` defines the `light`/`dark` color variables (background, ink, accent, etc.) for a given theme "direction" (`studio` by default). Tweak the hex values here to restyle the whole site.
- `FONTS` defines the display/body/mono font stacks.
- `CAT_COLORS` and `CHIP_ACTIVE_BG` control the accent color used for each category (`Dev`, `Cloud`, `IA`).

These values are turned into CSS custom properties (`--accent`, `--ink`, `--font-body`, …) in `themeVars()` and applied globally in [`src/routes/+layout.svelte`](src/routes/+layout.svelte), so any component can use `var(--name)`.

The current theme state (light/dark, and which "direction"/palette is active) is stored in [`src/lib/stores/theme.svelte.js`](src/lib/stores/theme.svelte.js).

### 3. Categories

Categories are currently hardcoded as `['All', 'Dev', 'Cloud', 'IA']` in [`src/lib/components/CategoryChips.svelte`](src/lib/components/CategoryChips.svelte). To add, rename, or remove a category:

1. Update the `CATS` array in `CategoryChips.svelte`.
2. Add a matching color entry in `CAT_COLORS` and `CHIP_ACTIVE_BG` in `src/lib/theme.js`.
3. Use the new category name as the `cat` value on your articles in `posts.js`.

### 4. Articles content

All article data lives in [`src/lib/data/posts.js`](src/lib/data/posts.js), exported as two objects:

- **`POSTS`** — the array of article metadata shown in cards/lists:
  ```js
  {
    id: 'a1',            // unique slug, used in the /articles/[id] route
    cat: 'Dev',           // must match one of the categories above
    featured: true,       // optional — marks the post shown as "featured" on the homepage
    title: '...',
    excerpt: '...',
    tags: ['Go', 'Redis'],
    read: 8,               // estimated reading time, in minutes
    dateLabel: 'June 9, 2026'
  }
  ```
- **`BODIES`** — an object keyed by article `id`, containing the article's body as an array of typed blocks:
  ```js
  a1: [
    { t: 'h2', x: 'A subtitle' },
    { t: 'p', x: 'A paragraph.' },
    { t: 'code', x: 'console.log("a code block")' },
    { t: 'quote', x: 'A pull quote.' },
    { t: 'ul', items: ['List item 1', 'List item 2'] }
  ]
  ```

To add a new article, append an entry to `POSTS` and add a matching `BODIES[id]` array. To remove one, delete both entries. No routing changes are needed — `/articles/[id]` resolves the post dynamically from `posts.js`.

### 5. About page

Edit [`src/routes/about/+page.svelte`](src/routes/about/+page.svelte) — the `cards` array (skills/topics highlighted), the bio text, and the photo (`/uploads/your-logo.jpeg`).

### 6. Author info on article pages

The author name, role, and bio shown on each article page are currently hardcoded in [`src/routes/articles/[id]/+page.svelte`](src/routes/articles/[id]/+page.svelte) (avatar, bio paragraph, GitHub/LinkedIn links) — update these to your own.

## Notes

- The app runs with `ssr = false` ([`src/routes/+layout.js`](src/routes/+layout.js)), so it's rendered fully client-side and exported as a static SPA.
- There is currently no `static/` folder in the repository — create one (`static/uploads/...`) to host the images referenced by the header, footer, about page, and article author cards.

Made with ❤️ by KevCastor.

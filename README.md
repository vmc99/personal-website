# mvamsi.com

The portfolio of Vamsi Mukkamala at [mvamsi.com](https://mvamsi.com) and the blog, Terminal Logs, at [mvamsi.com/blog](https://mvamsi.com/blog/). Built with [Astro](https://astro.build), deployed to GitHub Pages.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
```

## Viewing drafts

Posts with `draft: true` are hidden from the live site. To see them locally:

- **Dev server:** `npm run dev`, then open `/blog/`. Drafts show there, labelled "Draft". The home page (`/`) never lists drafts.
- **Production build:** `SHOW_DRAFTS=1 npm run build && npm run preview`. A plain `npm run build` leaves drafts out. Rebuild without the flag afterwards.

## Stale images or styles

If a replaced image (for example a post's `cover.png`) or a style change doesn't show up, clear the caches and restart:

```sh
rm -rf .astro node_modules/.astro node_modules/.vite dist
npm run dev
```

Working notes for contributors and coding agents are in [AGENTS.md](AGENTS.md).

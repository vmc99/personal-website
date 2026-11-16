# Terminal Logs — the blog at mvamsi.com/blog

Revised 14 November 2026. Read [DESIGN.md](DESIGN.md) first: the blog uses the same Logbook tokens, typefaces, header, footer and theme switch as the portfolio, and is part of the same Astro project. This file covers what is specific to the blog. Nothing here is built yet.

## Decisions

- **Name and address.** Terminal Logs, at `https://mvamsi.com/blog/`. Articles at `https://mvamsi.com/blog/<slug>/`, topics at `/blog/topics/<topic>/`, the feed at `/blog/rss.xml`.
- **A subfolder, not a subdomain.** Decided by Vamsi on 14 November 2026, replacing `blog.mvamsi.com`. One build and one deployment on the GitHub Pages site that already exists; the theme choice is shared without a cookie; page transitions run between portfolio and blog; and search engines see one site. The cost is independence: the blog cannot move to another platform without changing its address. Terminal Logs keeps its own name, mark, landing page and feed.
- **Where it lives.** Pages in `src/pages/blog/`, posts in `src/content/posts/<slug>/`, in the same project as the portfolio. Static output.
- **Reading comes first.** Native scrolling, no loading animation, no scroll-triggered reveals, no GSAP or Lenis. The title and first paragraph are on screen immediately.

## What the Anthropic references contribute

| Reference | Take | Leave |
| --- | --- | --- |
| [The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory) | The default article: title, dek, date and topic, narrow column, explanatory diagrams with captions, related reading | Typefaces, palette |
| [The situation report](https://www.anthropic.com/features/ebola-response) | The feature story: a larger opening, section openers, pull quotes, attributed quotations | Photography style, illustration style |
| [Medium reading features](https://help.medium.com/hc/en-us/categories/201798897-Reading) | Read-time estimate, copy link, image zoom, topics | Claps, public highlights, feeds, member features |

The earlier draft noted these pages were read as text only, without a rendered comparison. That is still true; Logbook was designed from their structure, not measured from their pixels.

## Layouts

**Index.** The Terminal Logs title across the page, then a first-person introduction ("I'm Vamsi, and this is my working log… and sometimes off the terminal.") beside the activity map, the two sharing the row 7:5 so the map sits close to the text. The activity map: one cell per day for the last 26 weeks, with a dark cell for each published post, built at build time from post dates and nothing else. One featured post as a colour field. Topic chips. Then the log: one row per post with date, title, one-sentence summary and read time. Search opens with `/`. With fewer than five posts, show the rows only and hide the chips.

**Technical article** (redesigned 16 November 2026). Opens with the post's colour field at page width, in its topic colour, the same block as the lead story on the landing, which becomes it on navigation: topic and date, a large serif title (up to about 4.75rem), the dek, then author and read time at the foot of the field. The generated cell cover sits to the right (a 14 by 3 strip below 900px). If the post has artwork, the field drops the cell cover and the image (2:1, 4:3 on phones; zoomable) sits across the field's bottom edge. The title lines up with the 58rem wide edge inside the field. Below it, a centred reading column, as on Medium and Substack: text, code blocks, diagrams, tables, video and portrait figures share the 42rem column's edges (long code lines scroll inside the block). Only a `wide` figure, the cover artwork and the end matter are 58rem, equally on both sides, so they stay centred. Settled 16 November 2026 after two detours that day: code and figures breaking out on both sides (code started left of the text), then everything on one left edge with code running on to the right (off-centre). The series box (two or more parts) and the contents come before the prose; the contents sit in the left margin from 1400px, outside the wide edge, and collapsed above the article below that. Stable heading links, footnotes with return links, captioned figures, code with a file name or terminal frame and a copy button. Code blocks use the design system's code colours, read from `tokens.css` by `src/styles/code-theme.mjs` (keywords and shell flags `--code-kw`, strings and numbers `--code-str`, function and property names `--code-fn`, comments `--muted`, the rest `--ink`) on `--code-bg`, with a strip (`--code-bar`) carrying the file name in grey; marked lines take the highlighter amber. In Dark the block sits on the raised surface with softened text (`--code-ink`, about 10:1, syntax about 8:1): on `--sunken` at full ink it measured 15:1, more than the page text, and glared. Inline code is weight 500 in Dark, where 400 rendered thin and grey; code blocks stay at 400. Ends with copy link, the next part of the series as a colour field, the author band, and up to three related posts as log rows.

**Feature story.** The same, selected per post with `format: feature`: the colour field runs edge to edge with a display-size title across its full width. Without artwork, the generated cover runs as a 21 by 2 strip of cells under the text (14 by 3 on phones) instead of a column beside the title, which left a block of empty field above it (changed 16 November 2026). With artwork, the image is set at page width across the field's bottom edge. The first line of the opening paragraph is set in small capitals, section openers are larger, and block quotes become pull quotes under a short accent bar, keeping the reading column's left edge so they line up with the text (they used to break out to the left only, which looked off-centre). No separate content system.

**Story** (added 16 November 2026), selected with `format: story`: a long read for outbreaks, natural disasters and space exploration, after Anthropic's [situation report](https://www.anthropic.com/features/ebola-response) and [Claude on Mars](https://www.anthropic.com/features/claude-on-mars). It opens on the artwork at the full width of the window and most of its height (88% of the window, at most two-thirds of its width), its caption in the column below; without artwork, on a full-width band of the topic colour holding 96 generated cells (16 by 6, 12 by 8 on phones). Then a centred title block: topic, an optional dateline (`place`), date; a display-size title; the dek; byline and read time; an optional `credit` line for photographs. The text is the usual centred column with a drop cap, chapter openers marked by three accent cells, and pull quotes. Instead of the contents, a chapter rail after Anthropic's model pages: short ticks at the window's left edge, one per chapter, the current one longest and darkest; its name shows in a dark pill for a moment when the chapter changes, and any chapter's name on hover or focus. The rail appears only while the text is in view, steps aside while a full-width image passes behind it, and shows from 1200px with JavaScript. Story components, usable in any post: `Figure bleed` (edge to edge, caption back in the column), `Gallery`, `Facts`, `CellMap`, `Timeline`, `Links` and `YouTube wide` (see MDX components). Always give the source and date of figures in a story, and keep sources in footnotes.

A post without artwork gets a generated cover: its topic's field colour and a cell pattern derived from its slug. Do not force a stock image onto short notes.

## Features

| When | Feature |
| --- | --- |
| Launch | Read-time estimate (labelled as an estimate), topics, related posts, copy link, table of contents, heading links, code copy, footnotes, captions, image zoom, search (Pagefind), RSS, sitemap, generated social images, activity map, series navigation |
| After launch, if wanted | Comments through Giscus; "copy link to this passage" using text fragments; email subscription once a provider and a cadence exist; a device-local reading list |
| Not planned | Audio, claps, public highlights, personalised feeds, accounts |

Scheduled publishing is dropped. A post is either `draft: true` or published by merging it. That removes the need for timed rebuilds.

## Content model

Fields: `title`, `description`, `publishedAt`, optional `updatedAt`, `draft`, `topics` (the first is the post's section and gives it its field colour), `tags` (free keywords, any number; added 16 November 2026), optional `series`, optional `cover` with `alt` and `caption`, `format` (`technical` by default, `feature` or `story`; not called `layout`, which MDX reserves for a layout file), optional `place` (a dateline, shown before the date), optional `credit` (who made the photographs or artwork), optional `featured`, optional `relatedProjects`, optional `relatedPosts`. The slug is the folder name. Read time and the table of contents are derived from the body.

Workflow: create `src/content/posts/<slug>/index.md`, add images beside it, preview locally, merge. Drafts are excluded from pages, search, RSS, the sitemap, related lists and the portfolio's Writing section. The repository is public, so a pushed draft can still be read on GitHub; keep unfinished posts on an unpushed branch if that matters.

**MDX components** for posts, in `src/components/mdx/`, available in every `.mdx` post without an import (the article page passes them to the post; images still need importing): `Figure` (an image with a caption; `wide` grows to 58rem, equally on both sides of the column; `bleed` runs it edge to edge across the window; otherwise it stays in the column, held to 80% of the window's height), `Gallery` (two to six images at 58rem, each with an optional caption), `Facts` (key figures with labels and a source note), `CellMap` (a map in cells marking places: each a cell with a thin ring and its name beside it on wider screens, a soft glow over the land around it in three strengths, a key and a text list of the places; `country="…"` (one or a list; full names, common short forms such as DRC, USA, UK, or ISO numeric codes) zooms to the countries' main landmasses, shades them and uses finer outlines, and `region` takes any box in degrees; outlines from Natural Earth (public domain) via `world-atlas`, 1:110m for the world and 1:50m zoomed, turned into cells at build time with `d3-geo`, so no script reaches the reader), `Timeline` (dated rows divided by hairlines, a cell per event, accent for `key` turning points), `Links` (raised tiles for sources and further reading, the site taken from the address) and `YouTube` (loads nothing from YouTube until the reader presses play, then plays from youtube-nocookie.com; a plain link without JavaScript; `wide` for 58rem). A post-specific component, such as an inline SVG diagram drawn with the tokens, can sit in the post's folder. Four layout samples are drafts: `sample-plain-article` (no artwork, so the field shows the generated cover), `sample-artwork-article` (a technical article with artwork and every element), `sample-feature-story` (the feature layout with artwork) and `sample-story` (the story layout with every story component). Delete them once the article design is settled.

**Tags and search** (16 November 2026). Tags show at the end of an article, on the row with copy link, and have pages at `/blog/tags/` (topics and all tags) and `/blog/tags/<tag>/`. The blog header has Portfolio, Tags and Search; below 760px they open from the same menu button as the portfolio, the theme button staying out. Search opens with `/` or the header button: the prompt mark beside a large serif input; before typing it shows all tags and the recent posts; typing suggests matching tags and lists posts as rows with each post's cell cover on its topic colour, date, topic, read time and the excerpt with matches marked. Arrow keys move through results. Tags are indexed with extra weight so a search for a tag finds its posts. The contents mark the section being read with accent text and a cell beside it.

## The existing Hugo folder

Found at `../blog-terminal-logs/` (Hugo 0.147, PaperMod). Checked on 13 November 2026:

- It is not a git repository and was never deployed. `blog.mvamsi.com` has no DNS record, the `baseURL` is a localhost path, and the Giscus IDs are placeholders. So there are no legacy URLs to redirect, no discussions to preserve, and no shortcodes in use that need converting. Its `DEPLOYMENT.md` is superseded by this plan.
- Most of `content/` is the PaperMod sample corpus (demo posts, French and Farsi test files). None of it is Vamsi's writing. Leave it behind.
- Three posts carry Vamsi's name. "Welcome to Terminal Logs" is worth rewriting shorter as the first entry, keeping its 22 September 2025 date. "Setting Up a Modern Development Environment" still contains template text ("Your Name", `your.email@example.com`) and reads as generic; keep it as a draft until it is rewritten around his actual setup. "Test Log" is a test; drop it.
- Worth carrying forward, because Vamsi built them: the activity heatmap with a featured post beside it (now the cell-grid motif for the whole system), the `featured` flag, the `series` and `post_number` fields, and the full-width cover treatment on wide screens.
- Its social links (`vamsimukkamala` on GitHub, LinkedIn and X) differ from the portfolio's (`vmc99`, `vamsi_mukkamala`). The git remote confirms `vmc99` for GitHub. Use one list in `src/site.ts` once Vamsi confirms it.

Keep the Hugo folder untouched as the source for those two posts and the heatmap logic.

## Launch content

The design will make thin posts look thinner. Launch with at least two real posts drawn from work Vamsi can describe first-hand. Candidates, to be confirmed by him:

- How the Anti-Pattern Resolutor decides whether to keep a model's edit (technical article).
- Building Chameleon at the Hacking Agents hackathon (feature story).
- The Zoom bot his cohort used (shorter note).

## Links between portfolio and blog

- "Blog" in the header points to `/blog/`. On blog pages the header brand is Terminal Logs with the prompt mark and points to `/blog/`; "Portfolio" in the blog's navigation points to `/`.
- `mvamsi.com/terminal-logs.html` forwards to `/blog/` through a static page with a meta refresh and a canonical link, because GitHub Pages has no server redirects.
- A case study links to the posts about it and each post links back to its project, through `relatedProjects`.
- Author details, navigation and social links come from one file, so the two halves cannot drift.
- One sitemap and one robots file for the whole site. Every page emits its own canonical URL. The feed lists blog posts only.
- Search: each article has its own title ending in "Terminal Logs", description, social image and `BlogPosting` structured data, so it is indexed and shared as an article in its own right.

## First design deliverable

Build the index and one technical article with a real draft post, real code and one real diagram, in both themes at 390 and 1440px, next to the portfolio hero. Judge the reading experience there before building anything else.

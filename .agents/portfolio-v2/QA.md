# V2 verification plan

Revised 14 November 2026. Run these against a production build, not the dev server.

## What has been verified so far

Only the design previews. The two exploration pages, `preview/portfolio-home.html` and `preview/blog-home.html`, as of 14 November 2026 with the owl hero and the footer twinkle: rendered in Chrome at 320, 390, 768, 1024 and 1440px with no horizontal overflow and no console errors, in light and dark; the owl seen looking at a simulated pointer, smiling when it came close, flapping after a click, asleep with its Z's, and centred on phone widths; the footer twinkle seen on both pages in both themes; the header captured condensed. From 13 November, before the owl: the header transition was sampled frame by frame (0.64s, constant header height) and captured mid-way, and the header-logo blink was detected by script. Not exercised: the click ripple frame by frame, click-to-replay, and interrupting the header transition half-way. Nothing was watched by a person at real frame rate, and nothing was tested under reduced motion, on a touch device, or in Safari or Firefox. And `preview/design-system.html`: rendered in Chrome through the pinned Playwright CLI, light and dark, at 320, 390, 768 and 1440px; no horizontal overflow at any of those widths; all three web fonts loaded; every text and background pairing it uses measured at 4.5:1 or better. It is a static mock with sample copy. The V2 spike (14 November 2026, production build, Chrome via the pinned CLI): home, blog index and one article at 390 and 1440px with no horizontal overflow and no console errors; Newsreader and Hanken Grotesk loaded; a stored Dark choice applied on load and carried from portfolio to blog; the switch cycled Auto → Light → Dark and Auto cleared storage; a portfolio → blog click ran as a view transition; code blocks on `--sunken` with no shadow in both themes (drafts build); drafts absent from pages, feed and sitemap; Pagefind indexed the article only; `/terminal-logs.html`, `/sitemap.xml`, `/static/resume.pdf` answer 200 and an unknown path 404. Foundation, same day: the header condenses at 16px with no height change (65px both states), the name wipes fully, the owl's eyes follow the pointer once condensed, the blink fired within seven seconds of pointer movement; the footer twinkle runs; the theme switch runs as a view transition; the blog prompt turns on the first blog page of the session and not on the second; both font preloads match the files the CSS uses; no overflow at 390 or 1440px. Blog and portfolio, same night: blog landing with lead story, generated cover and activity-map preview card (exercised with a temporary dated post, since deleted); search opened with `/`, results, empty state, Escape closes; article contents in the margin at 1440px and collapsed at 390px, heading anchors, footnotes, copy link, related posts (temporary post); portfolio home, two case studies and the privacy policy at 390 and 1440px with no overflow; home → case study ran as a view transition. Interaction, 15 November 2026: theme change while scrolled keeps the header solid (frozen mid-fade); the hero owl drew in, followed the pointer, smiled up close, flapped on click, slept with Z's after eight seconds, centred at 390px; both intros played in a fresh session (frames captured at a tenth speed through Chrome's animation controls) and were skipped on the second visit; the blog cursor blinked after the intro. Reduced motion (fresh session): no intro, owl drawn but still, no blink or sleep, header and footer transitions at 0s. JavaScript off at 390px: full content on home, blog, an article and a case study; theme and search buttons hidden; no intro cover; the empty owl field hidden. Keyboard on an article: skip link, brand, nav, search, theme, topic, contents links, all with a visible ring. Social images render at 1200 by 630. Theme fade, 15 November 2026 (production build, 1440px, home at the top and scrolled, blog landing, one article): every frame Chrome presented during a switch was captured and measured. Before the fix a switch stalled for 50 to 100ms, the header background differed from the page on 2 to 3 frames and the header name was unreadable for about 5 frames; after it, frames arrive every 17ms (at most one dropped frame in some runs), the header matches the page on every frame, including with the main thread deliberately blocked, and the header name, nav and footer links change in step with the body text. Empty cells measure within 1 of 255 per channel of `--raised` in both themes. The same per-frame check passes in Playwright's WebKit build (60 frames a second, nothing trailing), and the switch is instant under reduced motion. Not watched by a person at real frame rate, and not run in Safari itself. Page transitions, 15 November 2026 (production build, headed Chrome, real link clicks, 20 navigations across home, blog, article, case study and privacy policy): with linked stylesheets only 2 to 3 in 12 transitioned under `astro preview` and none when assets had to be revalidated or refetched; with stylesheets inlined, 20 in 20 under `astro preview`, with assets never cached, and with assets cached for 10 minutes as on GitHub Pages. Portfolio → blog and back both cross-fade at a steady 17ms a frame. Screenshots of home, footer, blog and article match the linked-stylesheet build pixel for pixel in both themes (only the random footer twinkle differs). Not tested: a real first visit over the internet, Safari (which has no cross-document transitions before 18.2), and `npm run dev`. Article samples, 16 November 2026 (drafts build, Chrome): the feature story with artwork at 390, 768 and 1440px and the feature layout without artwork (cell strip, 21 by 2, and 14 by 3 at 390px) with no overflow; its pull quotes measured on the same left and right edges as the paragraphs; the plain sample's cell cover beside the title; code blocks in the Logbook theme in Light and Dark at 2x (Python with marked lines, terminal, Java diff, JSON with added and removed lines), the copy button on hover; inline code at weight 500 in Dark. Later the same day, the centred column: text and code measured on the same edges, centred on the window, at 1440, 1360, 1100, 900, 390 and 320px, wide figures equal on both sides, no overflow; dark code blocks on the raised surface with softened text. The story layout (sample-story, drafts build, Chrome): opening artwork 0 to 1440px wide and 792px tall at 1440 by 900, title block centred, facts, gallery and wide figure at 928px centred, the full-bleed figure edge to edge with no overflow and its caption in the column; the no-artwork band of cells checked by building the sample without its cover; 390, 768 and 1440px with no overflow; Light and Dark with no console errors. Story components and the chapter rail, same day: the rail hidden over the opening, shown once the text is in view, hidden while the full-bleed figure passes, the current chapter marked and its name shown then hidden after about two seconds, a name on hover, hidden below 1200px; Timeline, CellMap (Light and Dark) and Links at 1440 and 390px with no overflow; components used without imports; the technical article's contents still mark the section read. CellMap revised: ring markers, names and land-following glow on the world map in Light and Dark; zoomed to Australia (Tasmania in, Macquarie Island left out of the framing) and, in a temporary test, to the Democratic Republic of the Congo with four towns; country names matched for 28 common spellings. The rail's shorter ticks checked. 404 page, same day (drafts build, `astro preview`, which answers unknown paths with it and status 404): the print-in and the fall captured mid-way and at rest, the torch under the pointer, Light and Dark at 1440 and 390px with no overflow and no console errors; no intro on the 404 in a fresh session while the next real page still plays it; suggestions checked for eight addresses (typos, `/privacy`, `/resume.pdf`, `/blog/welcome`, and two with no good match, which offer nothing). Topic pages now show the topic's name instead of its slug. Not checked by eye in Safari. Not yet: a full accessibility audit, touch, Safari, Firefox, performance figures, and the workflow on GitHub.

## During implementation

- Run Astro's type and content checks and a production build.
- Write tests only for behaviour that exists: theme switch, search, table of contents, code copy, mobile navigation. No tests that mirror static markup.
- Inspect full pages, not only the first screen, at 320, 390, 768 and 1440px and on a short laptop viewport. Look at wrapping, image crops, margins, overflow and anything sticky covering content.
- Run `web-design-guidelines` on the source and Taste's `scripts/lint.mjs` on the project. The second catches the font, mono-label, hairline and eyebrow tells listed in DESIGN.md.
- Keyboard access, visible focus, heading order, link text, alt text, 200% zoom and touch targets. Never disable browser zoom.

## Design system

- Tokens are declared once with `light-dark()`. No hard-coded colour in a component.
- Re-measure contrast for any token that changes. Each of ink, muted and accent must stay at 4.5:1 or better on ground, raised, sunken and all four fields, in both themes.
- Monospace appears only in code. One radius. Hairlines only between list rows and above footnotes.
- Hero headline is two lines at 1440px and no more than three at 390px.
- Diagrams are legible at 390px (stacked variant or horizontal scroll), follow the theme, and are never inverted.

## Themes

- Light, Dark and System on both sites at phone and desktop widths.
- First visit, reload, moving between portfolio and blog, a second tab left open while the choice changes, an OS change while System is selected.
- JavaScript disabled: the site follows the OS setting and the switch is hidden or inert, not broken.
- Storage blocked (private window, site data disabled): the switch still works for the current page view.
- No wrong-theme flash on first paint, checked with a throttled connection.
- Code blocks, figures, focus rings, captions and tables reviewed separately in each theme.
- The choice made on the portfolio holds on the blog and the reverse. Safari clearing it after seven days without a visit is expected behaviour, not a bug.

## Portfolio

- Work, case-study, résumé, email, GitHub, LinkedIn and blog links reach the right place.
- `/privacy-policy/` and `/static/resume.pdf` load at their existing addresses.
- Every claim on the page traces to something Vamsi confirmed: dates, employer and client naming, metrics, the award.
- The hero sequence runs once, leaves the page complete if it fails, and does nothing under reduced motion.
- Back and forward navigation, anchor offsets and resizing leave no duplicate animation listeners or stuck scroll state.

## Blog

- Index with zero, one and many posts. Search including its empty state. Topic chips. Activity map matches the real post dates.
- Article: table of contents by keyboard, heading links, footnotes and their return links, code copy feedback, captions, image zoom, wide tables and code that scroll inside their own box without widening the page.
- A representative article at 200% zoom, with JavaScript disabled, and with reduced motion.
- Drafts appear nowhere: pages, search index, feed, sitemap, related lists, the portfolio's Writing section.
- The PaperMod sample posts are absent from `src/content/`.
- Dates show the intended day in time zones either side of UTC. `publishedAt` is the original date; `updatedAt` is set only for real edits.
- Feed validates. Social images render for a long title and a short one.

## One site, two halves

- Links between portfolio and blog work in both directions, including post-to-project links and the Writing section.
- `/terminal-logs.html` forwards to `/blog/`, with no loop. `www` redirects to the apex.
- Every internal link and asset works under `/blog/` as well as at the root; nothing assumes it is served from `/`.
- Canonical tags, the feed, the sitemap, the robots file and social metadata all name `https://mvamsi.com`. No `localhost` or `/hugo-PaperMod/` URL ships.
- Search results from Pagefind contain blog articles only, not portfolio pages.
- Analytics loads once per page.
- The deploy workflow publishes from `main` only, and a failed build leaves the previous site in place.

## Performance and search

Targets to measure on a throttled phone profile, not claims: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less. Images have dimensions and responsive sources; offscreen media loads lazily; only the two first-paint font files are preloaded; a blog article ships no animation library. Check titles, descriptions, 404 pages and that the console is free of errors and missing assets.

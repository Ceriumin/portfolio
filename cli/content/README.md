# Content

All site content lives here as Markdown. Edit these files, then run
`npm run build`. The build inlines them into `src/contentdata.js` and rebuilds
`dist/bundle.js` — you never edit those.

## Files

- `profile.md` — name, tagline, and the `# about` / `# stack` key/value tables.
- `about.md` — the About prose, one paragraph per blank-line-separated block.
- `projects/*.md` — one project each. Filenames are numbered (`01-`, `02-`) to
  control ordering.
- `blog/*.md` — one post each, also numbered.

## Adding a project

Create `projects/NN-name.md`:

```markdown
---
name: My Project
featured: true            # optional — stars it in the list
summary: One-line summary
status: Ongoing            # optional
tech: React, Node, ...
link: https://example.com  # optional
---

The overview goes here. Write as many paragraphs as you like; blank lines
separate them.
```

## Adding a blog post

Create `blog/NN-slug.md`:

```markdown
---
title: My Post
date: 2026-09-01
readingTime: 5 min read
summary: Short summary shown in the list and at the top of the post.
---

Intro paragraph.

## A heading

Body text.

​```js title=example.js
const x = 1;
​```

> A callout / note.

- a list item
- another
```

Supported blocks: paragraphs, `##` headings, fenced code (```` ```lang title=file ````),
`>` notes, and `-` lists.

For preformatted ASCII diagrams use a ```` ```diagram ```` fence. Unlike prose it is never
re-wrapped and unlike a code block it has no line-number gutter — box-drawing and arrow glyphs
(`─ │ ┌ ┘ ▶ ▼ …`) are tinted with the accent, labels stay quiet. Keep lines under ~76 columns
so they don't wrap on narrow terminals.

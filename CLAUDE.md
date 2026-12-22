# CLAUDE.md

Static atlas of conflicts: a map plus one page per conflict. Plain HTML/CSS/JS on GitHub Pages, no build step.

## Rules
- Do not add a build step or dependencies without Alessio's approval.
- After adding or editing a conflict run `node scripts/check-consistency.mjs` (CI runs it too).
- Preview with `python -m http.server 8000`: `file://` blocks the loading of the texts.
- Every page keeps `<meta name="robots" content="noindex, nofollow">`: the site is not meant to be found.
- `js/notes-widget.js` is a copy: edit the original in `site-notes`. The site never reads notes back.

## A conflict = three files with the same `id`
- `data/conflicts.js`: map entry (`id`, `title`, `summary`, `coordinates`, `page`, `content`).
- `conflicts/<id>.html`: page. Only `<title>` and `CONTENT_FILE` change.
- `content/<id>.md`: text, loaded in the browser by `js/page-loader.js`.
- Change all three together (README, "Adding a new conflict"). Mismatches cause no build error: the section just stays empty.
- Never put content in the HTML.

## Writing `content/*.md`
- Keep the four `##` headings identical to `content/_template.md`.
- Cite right after the claim: `([Outlet](url))`; two sources: `([A](url), [B](url))`. Example: `content/gaza.md`.
- List every cited source again under "Sources".
- New outlet: first add it to `data/sources.js` with its tier (A-E) and source type.
- Write "as of" a date for claims that change quickly.
- Do not change facts, figures or attributions while rewriting: a correction is a separate, deliberate edit.

## Source rules (full text on `sources.html`, always binding)
- The more consequential the claim, the higher the tier it needs.
- If sources disagree on a figure, show both.
- What an involved party says about itself is attributed by name and goes under "Contested Narratives", unless a third party confirms it.
- Tier E never proves a fact: it only shows what that party says.

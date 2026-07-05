# mdsnpr.github.io

Personal academic website of **Jacob Kang** — Ph.D. student in the Fischell
Department of Bioengineering, University of Maryland, College Park.
Live at **https://mdsnpr.github.io/**.

A self-contained static site (HTML, CSS, vanilla JS) — no build step, no Jekyll.
`.nojekyll` tells GitHub Pages to serve the files as-is.

## Structure

```
index.html        Page markup (semantic sections)
css/style.css     All styling
js/data.js        ALL CONTENT lives here (single source of truth)
js/app.js         Renders data.js into the page + interactions
assets/           Portrait, CV (PDF), institution logos, favicon
```

## Editing content

Everything you'll update — bio, publications, news, talks, education,
experience, teaching, mentoring, awards, skills — lives in **`js/data.js`**.
Add a paper by appending one object to the relevant array; the page re-renders
it automatically. Author names written as `"Kang J."` are auto-highlighted.

To update the CV, replace `assets/cv-jacob-kang.pdf` (keep the filename).

## Preview locally

```bash
python -m http.server 8080
```
Then open http://localhost:8080/. Any change pushed to `main` republishes.

## History

The previous Jekyll-based site remains in this repository's git history
(commit `d01aac9`, "Add files via upload") and can be restored from there.

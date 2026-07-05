# mdsnpr.github.io

Personal academic website of **Jacob Kang** — Ph.D. student in the Fischell
Department of Bioengineering, University of Maryland, College Park.
Live at **https://mdsnpr.github.io/**.

Self-contained static site (HTML, CSS, vanilla JS) — no build step, no Jekyll
(`.nojekyll`). All content lives in **`js/data.js`**; `js/app.js` renders it.
To update the CV, replace `assets/cv-jacob-kang.pdf` (keep the filename).

Preview locally: `python -m http.server 8080` then open http://localhost:8080/.

The previous Jekyll-based site remains in this repository's git history and can
be restored from there if ever needed.

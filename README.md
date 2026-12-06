# MetaBytz Website

Static site for [metabytz.com](https://metabytz.com), deployed to GitHub Pages by `.github/workflows/static.yml` on every push to `main`.

- Pages: `index.html`, `services.html`, `apps.html`, `about.html`, `contact.html`
- Styles: `assets/css/style.css` · Scripts: `assets/js/main.js` · Font: Inter (self-hosted, `assets/fonts/`)
- Contact form: set `data-endpoint` on the `<form>` in `contact.html` (e.g. a Formspree URL) to receive submissions; otherwise it opens the visitor's email app.

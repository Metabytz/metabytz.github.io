# MetaBytz Website

Static site for [metabytz.com](https://metabytz.com), deployed to GitHub Pages by `.github/workflows/static.yml` on every push to `main`.

- `index.html` is the home page. All other pages are in `pages/`: services, apps, about, contact, privacy-policy, terms, sitemap
- SEO: `sitemap.xml`, `robots.txt`, canonical/Open Graph tags and JSON-LD in each page head; share image `assets/img/og-image.png`
- Styles: `assets/css/style.css` · Scripts: `assets/js/main.js` · Font: Inter (self-hosted, `assets/fonts/`)
- Contact form: set `data-endpoint` on the `<form>` in `contact.html` (e.g. a Formspree URL) to receive submissions; otherwise it opens the visitor's email app.

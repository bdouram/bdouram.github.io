# bdouram.github.io

Personal website of Bruno D. Miranda, PhD. Plain HTML/CSS/JS, no build step.

## Pages

- `index.html` — profile, education, experience, research highlights, selected publications, skills and contact
- `research/` — doctoral, master's and undergraduate research in detail
- `publications/` — journal and conference papers, theses and other work
- `experience/`, `contact/` — redirects to the matching sections of the home page (keeps old links working)
- `assets/` — stylesheet, script, portrait and favicon

## Publish on GitHub Pages

1. Create a repository named `bdouram.github.io`.
2. Push the contents of this folder to the `main` branch:
   ```bash
   git init && git add . && git commit -m "Personal website"
   git branch -M main
   git remote add origin https://github.com/bdouram/bdouram.github.io.git
   git push -u origin main
   ```
3. On GitHub: Settings → Pages → Source: Deploy from a branch, `main`, `/ (root)`.

## Preview locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Languages

The site is written in English. The flags (EN, PT, ES, CA, IT) switch the text to Brazilian Portuguese, Spanish, Catalan or Italian;
the choice is remembered in the browser. Translations live in `assets/i18n/pt.js`, `es.js`, `ca.js` and `it.js`, keyed by the
`data-i18n` attribute on each translatable element. Anything without a translation falls back to the English text.

## Search engines and AI agents

- Each page carries schema.org JSON-LD (Person, degrees, employer, award, publications with DOIs, theses), plus canonical,
  Open Graph and Twitter tags. Check it with https://search.google.com/test/rich-results or https://validator.schema.org.
- `sitemap.xml` and `robots.txt` let search engines find every page. After publishing, submit the sitemap in Google Search Console.
- `llms.txt` is a plain-text summary of the profile for AI agents and LLM-based search.
- The pages assume the site lives at https://bdouram.github.io/. If the address changes, update the URLs in the `<head>` of
  each page, in `sitemap.xml`, `robots.txt` and `llms.txt`.

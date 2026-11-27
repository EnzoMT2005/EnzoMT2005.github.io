# enzomt2005.github.io

Personal portfolio of Enzo Miquel Tarragó. It's an Astro static site in English, Spanish and Catalan (`/en/`, `/es/`, `/ca/`). The root page sends each visitor to their browser's language.

Each language has four pages: the intro (`/{lang}/`), studies (`/{lang}/studies/`), work and projects (`/{lang}/work/`) and contact (`/{lang}/contact/`). The shared header and footer live in `src/layouts/Base.astro`.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Update content

All the text lives in [`src/data/profile.ts`](src/data/profile.ts), each with three translations:

- **New project:** add an entry to `projects` with code `PRJ-02`. It shows up on the work page automatically.
- **New job or degree:** add it at the top of `experience` or `education` with the next code.
- **Interface labels** (buttons, headings) are in [`src/i18n/ui.ts`](src/i18n/ui.ts).

## CV files

Put the PDFs in `public/cv/` as `cv-es.pdf`, `cv-ca.pdf` and `cv-en.pdf`. When `cv-en.pdf` exists, change `en` in `cvFile` ([`src/i18n/ui.ts`](src/i18n/ui.ts)) to `{ href: '/cv/cv-en.pdf', lang: 'en' }`.

## Deploy to GitHub Pages

1. Create a public repo named `enzomt2005.github.io` on GitHub and push this folder to its `main` branch.
2. In the repo, go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.

## Design

The design follows a "Course Catalogue" direction: each role, degree and project is a coded catalogue entry. See `DESIGN.md`.

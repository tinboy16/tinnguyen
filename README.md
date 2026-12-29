# Python Docusaurus Template

A no-nonsense markdown-only template with runnable and editable Python code
blocks. Now with [Docusaurus 3.0](https://docusaurus.io/blog/releases/3.0)!

[Try it here](https://james-ansley.github.io/python-docusaurus-template/)


This site includes:

- Runnable editable python code blocks
- KaTeX math
- A search Bar
- A GitHub action to deploy to GitHub Pages


# Getting Started

Read the [Docusaurus](https://docusaurus.io/) documentation for information
on how Docusaurus works. The following sections only outline the _minimum
setup_ needed to set this template up for your own site.

Run `npm install` and `npm run start` to get started with development.

## Config

After cloning this template repo, you will need to replace all the
placeholder values in the `docusaurus.config.js` folder. The main fields
that you will definitely need to replace are commented with "`set this`".

Have a look at the
[Docusaurus configuration docs](https://docusaurus.io/docs/api/docusaurus-config)
to see if there are any other additional configuration options you would
need for your purpose.

## Pages

The main index page will need to be modified. This can be found at
`src/pages/index.js`.

You can then delete all the files in the `docs/` directory and start writing
your own pages.

## Styles

Change the `--ifm-color` css variables for light and dark mode in
`src/css/custom.scss` using
the [Docusaurus theme colour picker](https://docusaurus.io/docs/styling-layout#styling-your-site-with-infima)

## Other Changes

- Change the `name` field in `package.json` to the name of your project.
- Change the logo and favicon in the `static/img` directory to your own logo
  and favicon. If you change the names of these files, update them
  in `docusaurus.config.js`.
- Update the name in LICENSE (or the licence if you want to use a different
  license)


## Internationalization (vi / en)

Default locale: `vi` → served at `/`. Secondary locale: `en` → served at `/en/`.

### Development

Docusaurus 3.0.1 dev servers serve **exactly one locale**, and only that locale's
routes are registered. `npm run start` therefore has **no `/en/*` route**: opening
`http://localhost:3000/en/docs/intro` renders "Page Not Found" (the server still
answers HTTP 200 with the SPA shell, the client router finds no match). This is
expected Docusaurus behaviour, not a broken translation.

| Command | Serves | URL |
| --- | --- | --- |
| `npm run start` | Vietnamese only | http://localhost:3000/ |
| `npm run start:en` | English only | http://localhost:3001/en/ |
| `npm run preview` | Vietnamese **and** English (production build + `docusaurus serve`) | http://localhost:3000/ and http://localhost:3000/en/ |

Do **not** run two dev servers at the same time: both write their routes and client
bundle into the shared `.docusaurus/` folder, so the second one overwrites the
first one's route table and breaks it. `npm run start` / `npm run start:en` abort
with an explanation when port 3000 or 3001 is already in use
(`scripts/dev-i18n-guard.mjs`).

### Production build and deployment

```bash
npm run build       # builds ALL locales:  vi -> build/ , en -> build/en/
npm run serve       # serves build/ on http://localhost:3000 (both locales, production-like)
npm run deploy      # GitHub Pages: runs `docusaurus build` (all locales) then publishes build/
npm run verify:i18n # starts `docusaurus serve` and asserts every vi/en URL answers 200
```

`npm run build` is the only deployable output: `build/` (vi) + `build/en/` (en).

> ⚠️ `npm run build -- --locale en` is **not** a partial build of the same site.
> Docusaurus sets `localizePath: false` for single-locale builds, so it wipes
> `build/` (including `build/en/`) and writes an un-prefixed English site
> (`baseUrl: "/"`, all internal links without `/en`) to `build/`. Publishing that
> output is what makes `https://docs.tinnguyen.xyz/en/docs/intro` return 404.
> Use it only to compile-check the English catalog locally, then re-run
> `npm run build` before deploying.


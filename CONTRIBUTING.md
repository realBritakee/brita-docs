# Contributing

This repository holds the documentation site for the mods and plugins of Britakee Studios. The mods' code is
not here.

## Report a bug or suggest a feature

Use [New issue](https://github.com/realBritakee/britakee-docs/issues/new/choose) and pick a form. Search the
open issues first; one problem per issue.

## Fix a page

Small fixes (a typo, a wrong default, a missing step) are welcome.

1. Open the page on the site and click **Edit this page** at the bottom, or find it in `docs/`.
2. Change the text on GitHub and open a pull request with a short note on what was wrong.

Keep the style of the pages: plain English, short sentences, tables for commands and settings, sentence
case headings.

## Run the site locally

Needs Node.js 20 or newer.

```
npm ci
npm start
```

`npm run build` checks the whole site; it fails on broken links.

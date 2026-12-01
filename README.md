# Brita Docs

Documentation for the Minecraft mods and plugins of Britakee Studios:
**https://realbritakee.github.io/brita-docs/**

| Project | Docs |
|---|---|
| Brita Essentials (NeoForge, Minecraft 26.3 and 1.21.1) | [Read](https://realbritakee.github.io/brita-docs/brita-essentials) |
| Fallout Gunpack (TaCZ gun pack, Forge, NeoForge and Fabric, Minecraft 1.18.2 to 26.3) | [Read](https://realbritakee.github.io/brita-docs/fallout-gunpack) |

- Found a bug or have an idea? [Open an issue](https://github.com/realBritakee/brita-docs/issues/new/choose).
- Want to fix a page? See [CONTRIBUTING.md](CONTRIBUTING.md).

## How the site works

Built with [Docusaurus](https://docusaurus.io/) 3. Pages are Markdown files in `docs/`, one folder per mod or
plugin; each folder has its own sidebar in `sidebars.js` and a card on the home page (`src/pages/index.js`).
Search runs in the browser (`@easyops-cn/docusaurus-search-local`), no outside service.

Every push to `main` is built and published by `.github/workflows/deploy.yml` (GitHub Pages, source "GitHub
Actions"). Pull requests are only test-built.

```
npm ci        # install
npm start     # local preview at http://localhost:3000/brita-docs/
npm run build # full build into build/, fails on broken links
```

Fonts: Saira and JetBrains Mono, SIL Open Font License 1.1 (`src/css/fonts/*/OFL.txt`).

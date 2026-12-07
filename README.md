# Docs

Source for [docs.nocturne-standards.org](https://docs.nocturne-standards.org).

```bash
npm ci
npm run docs:build
```

The site is the `docs:build` output in `.vitepress/dist`. Cloudflare Pages
builds it from `main` of this repository.

This repository is published output. Every change arrives as a pull request
generated from the docs source; edits made here directly are overwritten by the
next publish. To report a problem with a page, open an issue.

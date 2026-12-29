# 2ndvoyage.com

The web page of [Second Voyage](https://github.com/second-voyage). It is a static page on Cloudflare Workers.

- `public/`: the page itself. `public/app.js` is built from `src/` and is not in the repository.
- `src/`: the ship at the top of the page, with [three.js](https://threejs.org). `ship.js` has the mast, the flag and the sail, `sea.js` the water, `app.js` the rest. Without WebGL a still picture is shown.
- `public/open-fire/`, `public/sea-legends/`, `public/havets-hersker/`: the games' own pages, each an `index.html` with its pictures and fonts. They are changed here, not in the games' repositories, and are published with the rest. A page asks GitHub for its game's latest release, so a release needs no change here. A new game needs its folder, a rule in `public/_headers` and a line in `public/sitemap.xml`.
- How far a game has come ("Feature complete", "In active development") is written in two places: on its disk in `public/index.html`, and on the game's own page.
- "Get involved" on the page links to the [organization's discussions](https://github.com/orgs/second-voyage/discussions). The form for game requests is in the [`.github` repository](https://github.com/second-voyage/.github).
- `art/`: `pictures.mjs` makes the logo, the share picture, the banner of the GitHub page and the still pictures from the same scene. `public/icon.svg`, the logo for small sizes, is drawn by hand.

```sh
pnpm install
pnpm dev   # http://localhost:8787
```

A push to `main` publishes to 2ndvoyage.com: Cloudflare (Workers Builds, on the Worker `second-voyage`) runs `pnpm run deploy`. The same command publishes from here; `pnpm deploy`, without `run`, is a command of pnpm's own.

The hull (`public/hull.glb`) was made with [Tripo](https://www.tripo3d.ai) and then cut and recolored. The font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (SIL Open Font License, `public/fonts/OFL.txt`). The pictures of the games are from their own pages.

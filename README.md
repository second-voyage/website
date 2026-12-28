# 2ndvoyage.com

The web page of [Second Voyage](https://github.com/second-voyage). It is a static page on Cloudflare Workers.

- `public/`: the page itself. `public/app.js` is built from `src/` and is not in the repository.
- `src/`: the ship at the top of the page, with [three.js](https://threejs.org). `ship.js` has the mast, the flag and the sail, `sea.js` the water, `app.js` the rest. Without WebGL a still picture is shown.
- `src/worker.js`: shows the games' own pages under this address: `/open-fire/`, `/sea-legends/` and `/havets-hersker/`. Each page is `docs/index.html` in its game's repository and is changed there; GitHub Pages publishes it, and it shows up here within about ten minutes. A new game needs a line there, in `wrangler.jsonc` and in `public/sitemap.xml`.
- How far a game has come ("Feature complete", "In active development") is written in two places: on its disk in `public/index.html`, and on the game's own page.
- "Get involved" on the page links to the [organization's discussions](https://github.com/orgs/second-voyage/discussions). The form for game requests is in the [`.github` repository](https://github.com/second-voyage/.github).
- `art/`: `pictures.mjs` makes the logo, the share picture, the banner of the GitHub page and the still pictures from the same scene. `public/icon.svg`, the logo for small sizes, is drawn by hand.

```sh
npm install
npm run dev      # http://localhost:8787
npm run deploy   # builds, and publishes to 2ndvoyage.com
```

The hull (`public/hull.glb`) was made with [Tripo](https://www.tripo3d.ai) and then cut and recolored. The font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (SIL Open Font License, `public/fonts/OFL.txt`). The pictures of the games are from their own pages.

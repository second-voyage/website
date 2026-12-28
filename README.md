# 2ndvoyage.com

The web page of [Second Voyage](https://github.com/second-voyage). It is a static page on Cloudflare Workers.

- `public/`: the page itself. `public/app.js` is built from `src/` and is not in the repository.
- `src/`: the ship at the top of the page, with [three.js](https://threejs.org). `ship.js` has the mast, the flag and the sail, `sea.js` the water, `app.js` the rest. Without WebGL a still picture is shown.
- `www/`: a Worker of its own that redirects www.2ndvoyage.com to 2ndvoyage.com. It is published by hand (`npm run deploy:www`), and only when it changes.
- `art/`: `pictures.mjs` makes the logo, the share picture, the banner of the GitHub page and the still pictures from the same scene. `public/icon.svg`, the logo for small sizes, is drawn by hand.

```sh
npm install
npm run dev      # http://localhost:8787
npm run deploy   # builds, and publishes to 2ndvoyage.com
```

The hull (`public/hull.glb`) was made with [Tripo](https://www.tripo3d.ai) and then cut and recolored. The font is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (SIL Open Font License, `public/fonts/OFL.txt`). The pictures of the games are from their own pages.

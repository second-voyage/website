// The games' own pages, shown under 2ndvoyage.com. Each page lives in its game's repository and is published there with
// GitHub Pages; this fetches it. Everything else on the site is a file in public/ and never gets here (wrangler.jsonc).
const PAGES = "https://second-voyage.github.io";
const GAMES = { "open-fire": "openfire", "sea-legends": "sea-legends", "havets-hersker": "havets-hersker" };

const ASKED = ["accept", "if-none-match", "if-modified-since", "range"];
const ANSWERED = ["accept-ranges", "content-encoding", "content-length", "content-range", "content-type", "etag", "last-modified"];
const only = (names, headers) => names.filter((n) => headers.has(n)).map((n) => [n, headers.get(n)]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const [, game, ...rest] = url.pathname.split("/");
    if (!Object.hasOwn(GAMES, game)) return env.ASSETS.fetch(request);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    // The pages name their pictures relative to themselves, so the slash matters
    if (!rest.length) return Response.redirect(`${url.origin}/${game}/${url.search}`, 301);

    const page = await fetch(`${PAGES}/${GAMES[game]}/${rest.join("/")}`, {
      method: request.method,
      headers: only(ASKED, request.headers),
      cf: { cacheEverything: true }, // for as long as GitHub says, ten minutes
    });
    // Nothing in public/ has this address either, so this is the site's own "not found" page
    if (page.status === 404) return env.ASSETS.fetch(request);

    const answer = new Response(page.body, { status: page.status, headers: only(ANSWERED, page.headers) });
    answer.headers.set("Cache-Control", page.status < 400 ? "max-age=600" : "no-store"); // Cloudflare turns GitHub's ten minutes into four hours for browsers
    answer.headers.set("X-Content-Type-Options", "nosniff");
    answer.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    return answer;
  },
};

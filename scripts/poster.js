// Finds a cover for an item that has `movie:`, `show:` (TMDB), `game:`
// (SteamGridDB), `book:`, `album:` or `podcast:` (Apple) in its front matter,
// or whose `url` is an Apple Books, Music or Podcasts page (no key needed).
// A year picks between remakes: "Dune (2021)".

const TMDB = "https://api.themoviedb.org/3/search";
const SGDB = "https://www.steamgriddb.com/api/v2";
const ITUNES = "https://itunes.apple.com";
// Store to search when there is no Apple link to take it from.
const COUNTRY = "ca";
const APPLE_URL = /^https:\/\/(?:books|music|podcasts)\.apple\.com\/([a-z]{2})\/(book|audiobook|album|podcast)\/(?:[^/?#]+\/)?(?:id)?(\d+)/;

async function getJson(url, token) {
  const headers = token ? { authorization: `Bearer ${token}` } : {};
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).hostname}`);
  return res.json();
}

// "Prey (2017)" -> ["Prey", "2017"]
const splitYear = (name) => name.match(/^(.*?)(?:\s*\((\d{4})\))?$/).slice(1);

async function tmdb(type, yearParam, name) {
  const [query, year] = splitYear(name);
  const url = `${TMDB}/${type}?${new URLSearchParams({ query, ...(year && { [yearParam]: year }) })}`;
  const hit = (await getJson(url, process.env.TMDB_TOKEN)).results.find((r) => r.poster_path);
  return hit && `https://image.tmdb.org/t/p/w780${hit.poster_path}`;
}

const plain = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

async function steamGrid(name) {
  const token = process.env.STEAMGRIDDB_API_KEY;
  const [query, year] = splitYear(name);
  const hits = (await getJson(`${SGDB}/search/autocomplete/${encodeURIComponent(query)}`, token)).data;
  // An add-on or toolkit can rank above the game itself, so an exact title wins.
  // release_date is in seconds.
  const ofYear = year ? hits.filter((hit) => new Date(hit.release_date * 1000).getUTCFullYear() === Number(year)) : [];
  const pool = ofYear.length ? ofYear : hits;
  const game = pool.find((hit) => plain(hit.name) === plain(query)) ?? pool[0];
  if (!game) return;
  const grids = await getJson(`${SGDB}/grids/game/${game.id}?dimensions=600x900&types=static&nsfw=false&humor=false`, token);
  return grids.data[0]?.url;
}

// Apple's artwork URL ends in the size it is scaled to fit.
const artwork = (hit, square) => hit?.artworkUrl100?.replace(/\/100x100bb(?=\.\w+$)/, square ? "/600x600bb" : "/600x900bb");

async function appleSearch(entity, title, name) {
  const [query] = splitYear(name);
  const url = `${ITUNES}/search?${new URLSearchParams({ term: query, entity, country: COUNTRY, limit: "10" })}`;
  const hits = (await getJson(url)).results;
  const hit = hits.find((h) => plain(h[title] ?? "") === plain(query)) ?? hits[0];
  return artwork(hit, entity !== "ebook");
}

async function appleLookup([, country, kind, id]) {
  const hit = (await getJson(`${ITUNES}/lookup?id=${id}&country=${country}`)).results[0];
  return artwork(hit, kind !== "book");
}

// [key variable, search, square]
const SOURCES = {
  movie: ["TMDB_TOKEN", (name) => tmdb("movie", "primary_release_year", name)],
  show: ["TMDB_TOKEN", (name) => tmdb("tv", "first_air_date_year", name)],
  game: ["STEAMGRIDDB_API_KEY", steamGrid],
  book: [null, (name) => appleSearch("ebook", "trackName", name)],
  album: [null, (name) => appleSearch("album", "collectionName", name), true],
  podcast: [null, (name) => appleSearch("podcast", "collectionName", name), true],
};

// shortcut: looked up again on every build (remembered only while the process
// runs); cache to disk if there are ever enough covers to slow the build.
const found = new Map();

// What to look up: a front matter key first, else an Apple link.
function request(data) {
  const type = Object.keys(SOURCES).find((key) => data[key]);
  if (type) {
    const [variable, search, square = false] = SOURCES[type];
    const name = String(data[type]).trim();
    return { id: `${type}: ${name}`, variable, square, search: () => search(name) };
  }
  const apple = typeof data.url === "string" && data.url.match(APPLE_URL);
  if (apple) return { id: data.url, square: apple[2] !== "book", search: () => appleLookup(apple) };
}

// { src, square }, or undefined. Never stops the build.
export async function findPoster(data) {
  const wanted = request(data);
  if (!wanted) return;
  const { id, variable, square, search } = wanted;
  if (variable && !process.env[variable]) return void console.warn(`[earlmade] No cover for "${id}": ${variable} is not set`);
  if (!found.has(id)) {
    try {
      const url = await search();
      // A cover that won't download would leave a blank box in place of the old thumbnail.
      if (url) {
        const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(5000) });
        if (!res.ok) throw new Error(`${res.status} for the cover image`);
      }
      if (!url) console.warn(`[earlmade] No cover found for "${id}"`);
      found.set(id, url);
    } catch (error) {
      console.warn(`[earlmade] Cover lookup failed for "${id}": ${error.message}`);
    }
  }
  const src = found.get(id);
  return src && { src, square };
}

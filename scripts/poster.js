// Finds a 2:3 cover for an item that has `movie:`, `show:` (TMDB) or `game:`
// (SteamGridDB) in its front matter. A year picks between remakes: "Dune (2021)".

const TMDB = "https://api.themoviedb.org/3/search";
const SGDB = "https://www.steamgriddb.com/api/v2";

async function getJson(url, token) {
  const res = await fetch(url, { headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(5000) });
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

const SOURCES = {
  movie: ["TMDB_TOKEN", (name) => tmdb("movie", "primary_release_year", name)],
  show: ["TMDB_TOKEN", (name) => tmdb("tv", "first_air_date_year", name)],
  game: ["STEAMGRIDDB_API_KEY", steamGrid],
};

// shortcut: looked up again on every build (remembered only while the process
// runs); cache to disk if there are ever enough covers to slow the build.
const found = new Map();

// The cover's URL, or undefined. Never stops the build.
export async function findPoster(data) {
  const type = Object.keys(SOURCES).find((key) => data[key]);
  if (!type) return;
  const [variable, search] = SOURCES[type];
  const name = String(data[type]).trim();
  const id = `${type}: ${name}`;
  if (!process.env[variable]) return void console.warn(`[earlmade] No cover for "${id}": ${variable} is not set`);
  if (!found.has(id)) {
    try {
      const url = await search(name);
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
  return found.get(id);
}

import assert from "node:assert/strict";
import { test } from "node:test";
import { findPoster } from "../scripts/poster.js";

test("findPoster asks the right service and never throws", async (t) => {
  const env = { ...process.env };
  t.after(() => (process.env = env));
  process.env.TMDB_TOKEN = process.env.STEAMGRIDDB_API_KEY = "test";
  const asked = [];
  t.mock.method(console, "warn", () => {});
  t.mock.method(globalThis, "fetch", async (url, options) => {
    if (options.method !== "HEAD") asked.push(url);
    if (url.endsWith("/gone.png")) return new Response("", { status: 404 });
    if (url.includes("Gone")) return Response.json({ data: [{ id: 9, name: "Gone" }] });
    if (url.includes("/grids/game/9?")) return Response.json({ data: [{ url: "https://sgdb.test/gone.png" }] });
    if (url.includes("/autocomplete/Prey"))
      return Response.json({ data: [{ id: 1, name: "Prey", release_date: 1152576000 }, { id: 2, name: "Prey", release_date: 1493942400 }] });
    if (url.includes("Broken")) return new Response("", { status: 500 });
    if (url.includes("/autocomplete/")) return Response.json({ data: [{ id: 8, name: "Esoteric Ebb Toolkit" }, { id: 7, name: "Esoteric Ebb" }] });
    if (url.includes("/grids/")) return Response.json({ data: [{ url: "https://sgdb.test/7.png" }] });
    return Response.json({ results: [{ poster_path: null }, { poster_path: "/p.jpg" }] });
  });

  assert.equal(await findPoster({ movie: "Dune (2021)" }), "https://image.tmdb.org/t/p/w780/p.jpg");
  assert.match(asked[0], /search\/movie\?query=Dune&primary_release_year=2021$/);
  assert.equal(await findPoster({ show: "Severance" }), "https://image.tmdb.org/t/p/w780/p.jpg");
  assert.match(asked[1], /search\/tv\?query=Severance$/);
  assert.equal(await findPoster({ game: "Esoteric Ebb" }), "https://sgdb.test/7.png");
  assert.match(asked.at(-1), /grids\/game\/7\?/);
  assert.equal(await findPoster({ game: "Broken" }), undefined);
  assert.equal(await findPoster({ game: "Gone" }), undefined);
  await findPoster({ game: "Prey (2017)" });
  assert.ok(asked.some((url) => /grids\/game\/2\?/.test(url)));
  assert.equal(await findPoster({ url: "https://example.com" }), undefined);
  delete process.env.TMDB_TOKEN;
  assert.equal(await findPoster({ movie: "Heat" }), undefined);
});

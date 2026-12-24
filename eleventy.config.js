import { IdAttributePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { existsSync } from "node:fs";
import { posix } from "node:path";
import { findPoster } from "./scripts/poster.js";
import picks from "./src/_data/picks.js";

// Every item (post, note or link) is one Markdown file in src/content/.
// Only items with `status: public` are built or listed. See CONTEXT.md.
const CONTENT_GLOB = "src/content/**/*.md";

const isPublic = (item) => item.data.status === "public";
const byNewest = (a, b) => b.date - a.date;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Local API keys (see README). The deploy sets them as build variables.
if (existsSync(".env")) process.loadEnvFile();

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({
    "node_modules/@web.awesome.me/webawesome-pro/dist-cdn": "webawesome",
    woff2: "fonts",
    "src/assets": "assets",
    "src/favicon.ico": "favicon.ico",
    "src/apple-touch-icon.png": "apple-touch-icon.png",
  });

  // Adds id="…" to headings so posts get linkable sections and a table of contents.
  eleventyConfig.addPlugin(IdAttributePlugin);

  // Every <img> in the built HTML (Markdown images next to an item, and link
  // thumbnails from `image:`) is optimised and served from the site. Images
  // with no alt text fail the build. Remote images are cached in .cache.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp", "auto"],
    widths: [400, 800, "auto"],
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } },
  });
  // Markdown's ![](…) gives alt="", which the transform accepts, so catch it here.
  eleventyConfig.amendLibrary("md", (md) => {
    const defaultImageRule = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, options, env, self) => {
      if (!tokens[idx].content.trim())
        throw new Error(`[earlmade] Image with no alt text in ${env.page?.inputPath}: ${tokens[idx].attrGet("src")}`);
      return defaultImageRule(tokens, idx, options, env, self);
    };
  });

  eleventyConfig.addGlobalData("isServe", process.env.ELEVENTY_RUN_MODE === "serve");

  // --- Collections ----------------------------------------------------------

  eleventyConfig.addCollection("items", async (api) => {
    const all = api.getFilteredByGlob(CONTENT_GLOB);
    // Hand-kept lists drift into duplicates; flag them at build time.
    // An item on a shelf missing from site.shelves gets no shelf filter, so warn too.
    const seen = new Map();
    for (const item of all) {
      const { shelf, site } = item.data;
      if (shelf && !site.shelves.includes(shelf))
        console.warn(`[earlmade] Unknown shelf "${shelf}" in ${item.inputPath}; add it to site.shelves in src/_data/site.js`);
      const url = item.data.url;
      if (!url) continue;
      if (seen.has(url)) console.warn(`[earlmade] Same URL saved twice: ${seen.get(url)} and ${item.inputPath}`);
      else seen.set(url, item.inputPath);
    }
    const items = all.filter(isPublic).sort(byNewest);
    // Only public items, so nothing private is sent to TMDB, SteamGridDB or Apple.
    await Promise.all(items.map(async (item) => (item.data.poster = await findPoster(item.data))));
    return items;
  });

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob(CONTENT_GLOB).filter((i) => isPublic(i) && i.data.kind === "post").sort(byNewest),
  );

  eleventyConfig.addCollection("startHere", (api) =>
    api.getFilteredByGlob(CONTENT_GLOB).filter((i) => isPublic(i) && i.data.startHere).sort(byNewest),
  );

  // Everything not public yet. Only rendered by `npm start` (see src/inbox.njk).
  eleventyConfig.addCollection("unpublished", (api) =>
    api.getFilteredByGlob(CONTENT_GLOB).filter((i) => !isPublic(i)).sort(byNewest),
  );

  // --- Filters --------------------------------------------------------------

  eleventyConfig.addFilter("readableDate", (date) => {
    const d = new Date(date);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });

  eleventyConfig.addFilter("dayHeading", (date) => {
    const d = new Date(date);
    return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  });

  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString());

  // A link's image: is a URL, or a file next to the item. Cards are drawn on
  // other pages, so a file becomes a path from src/, which the Image transform
  // resolves the same way from any page.
  eleventyConfig.addFilter("itemImage", (image, inputPath) =>
    URL.canParse(image) ? image : "/" + posix.relative(config.dir.input, posix.join(posix.dirname(inputPath), image)),
  );

  eleventyConfig.addFilter("hostname", (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  });

  // Groups a date-sorted list of items into [{ date, items }] by calendar day.
  eleventyConfig.addFilter("groupByDay", (items) => {
    const days = [];
    for (const item of items) {
      const key = new Date(item.date).toISOString().slice(0, 10);
      const last = days.at(-1);
      if (last && last.key === key) last.items.push(item);
      else days.push({ key, date: item.date, items: [item] });
    }
    return days;
  });

  // Tag counts across items, most used first: [{ tag, count }].
  eleventyConfig.addFilter("tagCounts", (items) => {
    const counts = new Map();
    for (const item of items) {
      for (const tag of item.data.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  });

  // Table of contents from a post's <h2> headings. Layouts see the content
  // before IdAttributePlugin adds ids, so compute the same id it will add.
  eleventyConfig.addFilter("toc", function (html = "") {
    const slugify = eleventyConfig.getFilter("slugify");
    return [...html.matchAll(/<h2([^>]*)>(.*?)<\/h2>/gs)].map(([, attrs, inner]) => {
      const text = inner.replace(/<[^>]+>/g, "").trim();
      return { id: attrs.match(/\bid="([^"]+)"/)?.[1] ?? slugify(text), text };
    });
  });

  eleventyConfig.addFilter("readingTime", (html = "") => {
    const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });

  // Plain text for search indexes and feeds.
  const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
  eleventyConfig.addFilter("plainText", (html = "") =>
    html
      .replace(/<[^>]+>/g, " ")
      .replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e])
      .replace(/\s+/g, " ")
      .trim(),
  );

  // --- Shortcodes -----------------------------------------------------------

  // {% callout "context" %}…{% endcallout %} → a typed Web Awesome callout.
  const CALLOUTS = {
    context: { variant: "brand", icon: "circle-info", label: "Context" },
    "heads-up": { variant: "warning", icon: "triangle-exclamation", label: "Heads up" },
    support: { variant: "neutral", icon: "hand-holding-heart", label: "If you need support" },
  };
  // The blank lines matter: they let Markdown inside the callout render as Markdown.
  eleventyConfig.addPairedShortcode("callout", (content, type = "context", label) => {
    const c = CALLOUTS[type] ?? CALLOUTS.context;
    return [
      `<wa-callout variant="${c.variant}" class="callout">`,
      `<wa-icon slot="icon" name="${c.icon}"></wa-icon>`,
      `<strong class="callout-label">${label ?? c.label}</strong>`,
      "",
      content.trim(),
      "",
      "</wa-callout>",
    ].join("\n");
  });

  eleventyConfig.addPairedShortcode("pick", renderPick);
}


// {% pick "bevel", "new" %}Why I use it.{% endpick %} → one app, game, book or
// show from src/_data/picks.js, drawn the same way in every post: icon, name
// (linked), maker, an optional "since last year" badge, and the comment.
const PICK_STATUS = {
  new: { variant: "success", appearance: "filled-outlined", label: "New" },
  same: { variant: "neutral", appearance: "outlined", label: "No change" },
  changed: { variant: "brand", appearance: "filled-outlined", label: "Changed" },
  dropped: { variant: "danger", appearance: "filled-outlined", label: "Dropped" },
};
const escapeHtml = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function renderPick(content, key, status) {
  const p = picks[key];
  if (!p) throw new Error(`[earlmade] Unknown pick "${key}" in ${this.page?.inputPath}; add it to src/_data/picks.js`);
  if (status && !PICK_STATUS[status])
    throw new Error(`[earlmade] Unknown pick status "${status}" in ${this.page?.inputPath}; use one of ${Object.keys(PICK_STATUS).join(", ")}`);
  const cover = await findPoster(p);
  const icon = cover
    ? `<img src="${escapeHtml(cover.src)}" alt="" width="600" height="${cover.square ? 600 : 900}" sizes="5rem" eleventy:widths="160,320" eleventy:optional="placeholder">`
    : p.icon
    ? `<img src="${escapeHtml(p.icon)}" alt="" width="256" height="256" sizes="3.5rem" eleventy:widths="128,256" eleventy:optional="placeholder">`
    : `<wa-icon name="${escapeHtml(p.glyph ?? "cube")}"${p.brand ? ' family="brands"' : ""}></wa-icon>`;
  const name = p.url ? `<a class="pick-name" href="${escapeHtml(p.url)}">${escapeHtml(p.name)}</a>` : `<span class="pick-name">${escapeHtml(p.name)}</span>`;
  const s = PICK_STATUS[status];
  const badge = s ? ` <wa-badge variant="${s.variant}" appearance="${s.appearance}" class="pick-status">${s.label}</wa-badge>` : "";
  const by = p.by ? ` <span class="pick-by">${escapeHtml(p.by)}</span>` : "";
  const body = content.trim();
  // As with callouts, the blank lines let Markdown in the comment render as Markdown.
  return [
    `<div class="pick${cover ? (cover.square ? " pick-cover pick-square" : " pick-cover") : p.icon ? "" : " pick-glyph"}"${status ? ` data-status="${status}"` : ""}>`,
    `<div class="pick-icon" aria-hidden="true">${icon}</div>`,
    `<div class="pick-body">`,
    `<p class="pick-head">${name}${by}${badge}</p>`,
    ...(body ? ["", body, ""] : []),
    "</div>",
    "</div>",
  ].join("\n");
}

export const config = {
  dir: { input: "src" },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};

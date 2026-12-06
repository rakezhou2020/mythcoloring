const xmlEscape = (value = "") => String(value).replace(/[<>&'\"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[character]));
const videoUrl = (origin, key) => `${origin}/videos/media/${key.split("/").map(encodeURIComponent).join("/")}`;
const genericVideoTitle = (value) => /^coloring video(?:\s+\d+)?$/i.test(String(value || "").trim());
const isIndexableVideo = (video) => !genericVideoTitle(video.title) && String(video.description || "").trim().length >= 40;

export async function onRequestGet(context) {
  const db = context.env.MYTHCOLORING_DB;
  if (!db) return new Response("Video catalogue is unavailable.", { status: 503 });
  const origin = new URL(context.request.url).origin;
  const { results = [] } = await db.prepare("SELECT slug, title, description, cover_key, video_key, duration_seconds, created_at, updated_at FROM videos WHERE status='published' ORDER BY updated_at DESC").all();
  const entries = results.filter(isIndexableVideo).map((video) => `\n  <url>\n    <loc>${xmlEscape(`${origin}/videos/${video.slug}/`)}</loc>\n    <lastmod>${xmlEscape(String(video.updated_at || video.created_at).slice(0, 10))}</lastmod>\n    <video:video>\n      <video:thumbnail_loc>${xmlEscape(videoUrl(origin, video.cover_key))}</video:thumbnail_loc>\n      <video:title>${xmlEscape(video.title)}</video:title>\n      <video:description>${xmlEscape(video.description)}</video:description>\n      <video:content_loc>${xmlEscape(videoUrl(origin, video.video_key))}</video:content_loc>${Number(video.duration_seconds) > 0 ? `\n      <video:duration>${Number(video.duration_seconds)}</video:duration>` : ""}\n    </video:video>\n  </url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${entries}\n</urlset>`, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=60" } });
}

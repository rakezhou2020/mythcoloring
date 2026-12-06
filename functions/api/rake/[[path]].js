const json = (value, status = 200, headers = {}) => new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
const id = () => crypto.randomUUID();
const now = () => new Date().toISOString();
const statusValues = new Set(["draft", "published", "hidden"]);
const text = (value, fallback = "") => typeof value === "string" ? value.trim() : fallback;
const sessionCookie = "__Host-mythcoloring_rake";
const sessionAgeSeconds = 60 * 60 * 24 * 7;

function cookies(request) {
  return Object.fromEntries((request.headers.get("cookie") || "").split(";").map((part) => {
    const index = part.indexOf("=");
    return index < 0 ? ["", ""] : [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1).trim())];
  }));
}
function bytes(value) { return new TextEncoder().encode(value); }
function toBase64Url(bytesValue) {
  let binary = "";
  for (const byte of bytesValue) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
async function signature(value, password) {
  const key = await crypto.subtle.importKey("raw", bytes(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toBase64Url(new Uint8Array(await crypto.subtle.sign("HMAC", key, bytes(value))));
}
function equal(left, right) {
  if (left.length !== right.length) return false;
  let result = 0;
  for (let index = 0; index < left.length; index += 1) result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return result === 0;
}
async function session(request, password) {
  if (!password) return null;
  const token = cookies(request)[sessionCookie];
  if (!token) return null;
  const [expiresAt, nonce, suppliedSignature] = token.split(".");
  if (!expiresAt || !nonce || !suppliedSignature || Number(expiresAt) < Date.now()) return null;
  const payload = `${expiresAt}.${nonce}`;
  const expectedSignature = await signature(payload, password);
  return equal(expectedSignature, suppliedSignature) ? "rake-admin" : null;
}
async function newSession(password) {
  const expiresAt = Date.now() + sessionAgeSeconds * 1000;
  const nonce = toBase64Url(crypto.getRandomValues(new Uint8Array(24)));
  const payload = `${expiresAt}.${nonce}`;
  return `${payload}.${await signature(payload, password)}`;
}
function setSessionCookie(token) {
  return `${sessionCookie}=${encodeURIComponent(token)}; Path=/; Max-Age=${sessionAgeSeconds}; HttpOnly; Secure; SameSite=Lax`;
}
function clearSessionCookie() {
  return `${sessionCookie}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}
async function body(request) { try { return await request.json(); } catch { return {}; } }
const videoMimeTypes = new Set(["video/mp4"]);
const coverMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const fileValue = (form, key) => { const value = form.get(key); return value && typeof value === "object" && typeof value.arrayBuffer === "function" && value.name && value.size > 0 ? value : null; };
const safeSlug = (value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeExtension = (file, fallback) => { const extension = text(file.name).split(".").pop()?.toLowerCase(); return /^[a-z0-9]{1,5}$/.test(extension || "") ? extension : fallback; };
const slugFrom = (value) => text(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 72);
const titleFromFile = (file) => {
  const stem = text(file?.name).replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  return stem && /[a-z]/i.test(stem) && !/^(?:video|clip|movie|upload|untitled)?\s*\d*$/i.test(stem) ? stem.replace(/\b\w/g, (letter) => letter.toUpperCase()) : "Coloring Video";
};
async function uniqueVideoSlug(db, value, videoId, currentId = "") {
  const base = slugFrom(value) || `coloring-video-${videoId.slice(0, 8)}`; let candidate = base; let suffix = 2;
  while (true) { const query = currentId ? "SELECT id FROM videos WHERE slug=? AND id!=?" : "SELECT id FROM videos WHERE slug=?"; const found = await db.prepare(query).bind(...(currentId ? [candidate, currentId] : [candidate])).first(); if (!found) return candidate; candidate = `${base}-${suffix++}`; }
}
async function putVideoFile(bucket, key, file) { await bucket.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } }); return key; }
async function videoFormValues(request, existing = null) {
  const form = await request.formData();
  const title = text(form.get("title")); const slug = text(form.get("slug")); const description = text(form.get("description")); const categorySlug = text(form.get("categorySlug")) || null;
  const durationSeconds = Math.max(0, Math.floor(Number(text(form.get("durationSeconds"), "0")) || 0)); const status = statusValues.has(text(form.get("status"))) ? text(form.get("status")) : "draft";
  return { form, title, slug, description, categorySlug, durationSeconds, status, video: fileValue(form, "video"), cover: fileValue(form, "cover"), existing };
}
async function audit(db, actor, action, entity, entityId, details = {}) {
  await db.prepare("INSERT INTO admin_audit_log (id, actor_email, action, entity_type, entity_id, details_json) VALUES (?, ?, ?, ?, ?, ?)").bind(id(), actor, action, entity, entityId, JSON.stringify(details)).run();
}
function pageValues(data = {}) {
  const status = statusValues.has(data.status) ? data.status : "draft";
  return [text(data.contentType, "mythology"), text(data.title), text(data.slug), text(data.creatureSlug) || null, text(data.shortDescription), text(data.longDescription), text(data.lineArtUrl) || null, text(data.colorReferenceUrl) || null, text(data.finishedUrl) || null, text(data.thumbnailUrl) || null, text(data.printPdfUrl) || null, text(data.productType) || null, text(data.difficulty) || null, Number.isInteger(data.colorCount) ? data.colorCount : null, text(data.seoTitle) || null, text(data.metaDescription) || null, text(data.canonical) || null, data.featured ? 1 : 0, status, Number.isInteger(data.sortOrder) ? data.sortOrder : 0];
}
async function pageList(db, url) {
  const q = text(url.searchParams.get("q"));
  const status = text(url.searchParams.get("status"));
  const categoryId = text(url.searchParams.get("categoryId"));
  const themeId = text(url.searchParams.get("themeId"));
  const featured = url.searchParams.get("featured");
  const clauses = []; const values = [];
  if (q) { clauses.push("(p.title LIKE ? OR p.slug LIKE ?)"); values.push(`%${q}%`, `%${q}%`); }
  if (statusValues.has(status)) { clauses.push("p.status = ?"); values.push(status); }
  if (categoryId) { clauses.push("EXISTS (SELECT 1 FROM page_categories filter_pc WHERE filter_pc.page_id=p.id AND filter_pc.category_id=?)"); values.push(categoryId); }
  if (themeId) { clauses.push("EXISTS (SELECT 1 FROM page_themes filter_pt WHERE filter_pt.page_id=p.id AND filter_pt.theme_id=?)"); values.push(themeId); }
  if (featured === "true") clauses.push("p.featured = 1");
  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const result = await db.prepare(`SELECT p.*, GROUP_CONCAT(DISTINCT c.name) AS categories, GROUP_CONCAT(DISTINCT t.name) AS themes, GROUP_CONCAT(DISTINCT t.id) AS theme_ids, COUNT(DISTINCT l.id) AS product_link_count FROM coloring_pages p LEFT JOIN page_categories pc ON pc.page_id=p.id LEFT JOIN categories c ON c.id=pc.category_id LEFT JOIN page_themes pt ON pt.page_id=p.id LEFT JOIN themes t ON t.id=pt.theme_id LEFT JOIN product_links l ON l.page_id=p.id AND l.enabled=1 ${where} GROUP BY p.id ORDER BY p.sort_order, p.title`).bind(...values).all();
  return result.results;
}

export async function onRequest(context) {
  const url = new URL(context.request.url); const path = (context.params.path || []).join("/"); const method = context.request.method;
  const password = context.env.RAKE_ADMIN_PASSWORD;
  if (!password) return json({ error: "RAKE_ADMIN_PASSWORD is not configured." }, 503);
  if (path === "login" && method === "POST") {
    const data = await body(context.request);
    if (!equal(text(data.password), password)) return json({ error: "Incorrect password." }, 401);
    return json({ authenticated: true }, 200, { "set-cookie": setSessionCookie(await newSession(password)) });
  }
  if (path === "logout" && method === "POST") return json({ authenticated: false }, 200, { "set-cookie": clearSessionCookie() });
  const actor = await session(context.request, password);
  if (path === "session" && method === "GET") return json({ authenticated: Boolean(actor) }, actor ? 200 : 401);
  if (!actor) return json({ error: "Administrator login is required." }, 401);
  const db = context.env.MYTHCOLORING_DB;
  if (!db) return json({ error: "MYTHCOLORING_DB is not bound." }, 503);
  if (path === "videos" && method === "GET") return json((await db.prepare("SELECT id,title,slug,description,category_slug,duration_seconds,status,video_key,cover_key,created_at,updated_at FROM videos ORDER BY updated_at DESC").all()).results);
  if (path === "videos" && method === "POST") {
    const values = await videoFormValues(context.request); const bucket = context.env.MYTHCOLORING_MEDIA;
    if (!bucket) return json({ error: "MYTHCOLORING_MEDIA R2 binding is not configured." }, 503);
    if (!values.video || !videoMimeTypes.has(values.video.type) || !values.cover || !coverMimeTypes.has(values.cover.type)) return json({ error: "Upload one MP4 video and one JPEG, PNG, or WebP cover image." }, 422);
    if (values.video.size > 100 * 1024 * 1024 || values.cover.size > 12 * 1024 * 1024) return json({ error: "Video must be 100 MB or smaller and the cover must be 12 MB or smaller." }, 413);
    const videoId = id(); const title = values.title || titleFromFile(values.video); const slug = await uniqueVideoSlug(db, values.slug || title, videoId); const videoKey = `videos/${videoId}/video.${safeExtension(values.video, "mp4")}`; const coverKey = `videos/covers/${videoId}.${safeExtension(values.cover, "jpg")}`;
    try { await putVideoFile(bucket, videoKey, values.video); await putVideoFile(bucket, coverKey, values.cover); await db.prepare("INSERT INTO videos (id,title,slug,description,video_key,cover_key,category_slug,duration_seconds,status) VALUES (?,?,?,?,?,?,?,?,?)").bind(videoId, title, slug, values.description, videoKey, coverKey, values.categorySlug, values.durationSeconds, values.status).run(); } catch { await bucket.delete(videoKey).catch(() => undefined); await bucket.delete(coverKey).catch(() => undefined); return json({ error: "Unable to save the video." }, 409); }
    await audit(db, actor, "create", "video", videoId); return json({ id: videoId }, 201);
  }
  const videoMatch = path.match(/^videos\/([^/]+)$/);
  if (videoMatch && method === "PATCH") {
    const existing = await db.prepare("SELECT * FROM videos WHERE id=?").bind(videoMatch[1]).first(); if (!existing) return json({ error: "Not found." }, 404);
    const values = await videoFormValues(context.request, existing); const bucket = context.env.MYTHCOLORING_MEDIA;
    if (!values.title || !safeSlug(values.slug)) return json({ error: "An English title and lowercase hyphenated slug are required." }, 422);
    if ((values.video || values.cover) && !bucket) return json({ error: "MYTHCOLORING_MEDIA R2 binding is not configured." }, 503);
    if (values.video && (!videoMimeTypes.has(values.video.type) || values.video.size > 100 * 1024 * 1024)) return json({ error: "Video must be an MP4 file of 100 MB or smaller." }, 422);
    if (values.cover && (!coverMimeTypes.has(values.cover.type) || values.cover.size > 12 * 1024 * 1024)) return json({ error: "Cover must be a JPEG, PNG, or WebP image of 12 MB or smaller." }, 422);
    let videoKey = existing.video_key; let coverKey = existing.cover_key;
    try { if (values.video) { videoKey = `videos/${existing.id}/video.${safeExtension(values.video, "mp4")}`; await putVideoFile(bucket, videoKey, values.video); } if (values.cover) { coverKey = `videos/covers/${existing.id}.${safeExtension(values.cover, "jpg")}`; await putVideoFile(bucket, coverKey, values.cover); } await db.prepare("UPDATE videos SET title=?,slug=?,description=?,video_key=?,cover_key=?,category_slug=?,duration_seconds=?,status=?,updated_at=? WHERE id=?").bind(values.title, values.slug, values.description, videoKey, coverKey, values.categorySlug, values.durationSeconds, values.status, now(), existing.id).run(); } catch { return json({ error: "Unable to update the video. The slug may already exist." }, 409); }
    await audit(db, actor, "update", "video", existing.id); return json({ ok: true });
  }
  if (path === "dashboard" && method === "GET") {
    const rows = await db.batch(["SELECT COUNT(*) AS value FROM coloring_pages", "SELECT COUNT(*) AS value FROM coloring_pages WHERE status='published'", "SELECT COUNT(*) AS value FROM coloring_pages WHERE status='draft'", "SELECT COUNT(*) AS value FROM coloring_pages WHERE status='hidden'", "SELECT COUNT(*) AS value FROM themes", "SELECT COUNT(*) AS value FROM categories", "SELECT COUNT(*) AS value FROM media", "SELECT COUNT(DISTINCT page_id) AS value FROM product_links WHERE enabled=1", "SELECT COUNT(*) AS value FROM coloring_pages WHERE id NOT IN (SELECT DISTINCT page_id FROM product_links WHERE enabled=1)"].map((sql) => db.prepare(sql)));
    const recent = await db.prepare("SELECT id, title, slug, status, updated_at FROM coloring_pages ORDER BY created_at DESC LIMIT 8").all();
    return json({ totals: rows.map((entry) => entry.results[0].value), recent: recent.results });
  }
  if (path === "coloring-pages" && method === "GET") return json(await pageList(db, url));
  if (path === "coloring-pages" && method === "POST") {
    const data = await body(context.request); if (!text(data.title) || !text(data.slug)) return json({ error: "Title and slug are required." }, 422);
    const pageId = id(); const values = pageValues(data);
    try { await db.prepare("INSERT INTO coloring_pages (id, content_type, title, slug, creature_slug, short_description, long_description, line_art_url, color_reference_url, finished_url, thumbnail_url, print_pdf_url, product_type, difficulty, color_count, seo_title, meta_description, canonical, featured, status, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(pageId, ...values).run(); } catch { return json({ error: "The slug must be unique." }, 409); }
    await audit(db, actor, "create", "coloring_page", pageId); return json({ id: pageId }, 201);
  }
  const pageMatch = path.match(/^coloring-pages\/([^/]+)$/);
  if (pageMatch && method === "GET") { const result = await db.prepare("SELECT * FROM coloring_pages WHERE id=?").bind(pageMatch[1]).first(); return result ? json(result) : json({ error: "Not found." }, 404); }
  if (pageMatch && method === "PATCH") {
    const data = await body(context.request); if (!text(data.title) || !text(data.slug)) return json({ error: "Title and slug are required." }, 422);
    try { await db.prepare("UPDATE coloring_pages SET content_type=?, title=?, slug=?, creature_slug=?, short_description=?, long_description=?, line_art_url=?, color_reference_url=?, finished_url=?, thumbnail_url=?, print_pdf_url=?, product_type=?, difficulty=?, color_count=?, seo_title=?, meta_description=?, canonical=?, featured=?, status=?, sort_order=?, updated_at=? WHERE id=?").bind(...pageValues(data), now(), pageMatch[1]).run(); } catch { return json({ error: "The slug must be unique." }, 409); }
    await audit(db, actor, "update", "coloring_page", pageMatch[1]); return json({ ok: true });
  }
  if (pageMatch && method === "DELETE") { await db.prepare("DELETE FROM coloring_pages WHERE id=?").bind(pageMatch[1]).run(); await audit(db, actor, "delete", "coloring_page", pageMatch[1]); return json({ ok: true }); }
  if (path === "coloring-pages/bulk" && method === "POST") {
    const data = await body(context.request); const ids = Array.isArray(data.ids) ? data.ids.filter((value) => typeof value === "string") : []; if (!ids.length) return json({ error: "Select at least one coloring page." }, 422);
    const placeholders = ids.map(() => "?").join(","); const action = text(data.action);
    if (["published", "draft", "hidden"].includes(action)) await db.prepare(`UPDATE coloring_pages SET status=?, updated_at=? WHERE id IN (${placeholders})`).bind(action, now(), ...ids).run();
    else if (["feature", "unfeature"].includes(action)) await db.prepare(`UPDATE coloring_pages SET featured=?, updated_at=? WHERE id IN (${placeholders})`).bind(action === "feature" ? 1 : 0, now(), ...ids).run();
    else if (action === "delete") await db.prepare(`DELETE FROM coloring_pages WHERE id IN (${placeholders})`).bind(...ids).run();
    else return json({ error: "Unsupported bulk action." }, 422);
    await audit(db, actor, `bulk_${action}`, "coloring_page", null, { ids }); return json({ ok: true });
  }
  if (path === "themes" && method === "GET") return json((await db.prepare("SELECT t.*, COUNT(pt.page_id) AS page_count FROM themes t LEFT JOIN page_themes pt ON pt.theme_id=t.id GROUP BY t.id ORDER BY t.sort_order, t.name").all()).results);
  if (path === "themes" && method === "POST") {
    const data = await body(context.request); if (!text(data.name) || !text(data.slug)) return json({ error: "Name and slug are required." }, 422); const themeId = id();
    try { await db.prepare("INSERT INTO themes (id,name,slug,cover_url,short_description,long_description,seo_title,meta_description,canonical,featured,status,sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)").bind(themeId,text(data.name),text(data.slug),text(data.coverUrl)||null,text(data.shortDescription),text(data.longDescription),text(data.seoTitle)||null,text(data.metaDescription)||null,text(data.canonical)||null,data.featured?1:0,statusValues.has(data.status)?data.status:"draft",Number.isInteger(data.sortOrder)?data.sortOrder:0).run(); } catch { return json({ error: "The slug must be unique." }, 409); }
    await audit(db, actor, "create", "theme", themeId); return json({ id: themeId }, 201);
  }
  const themeMatch = path.match(/^themes\/([^/]+)$/);
  if (themeMatch && method === "PATCH") { const data = await body(context.request); if (!text(data.name) || !text(data.slug)) return json({ error: "Name and slug are required." }, 422); try { await db.prepare("UPDATE themes SET name=?,slug=?,cover_url=?,short_description=?,long_description=?,seo_title=?,meta_description=?,canonical=?,featured=?,status=?,sort_order=?,updated_at=? WHERE id=?").bind(text(data.name),text(data.slug),text(data.coverUrl)||null,text(data.shortDescription),text(data.longDescription),text(data.seoTitle)||null,text(data.metaDescription)||null,text(data.canonical)||null,data.featured?1:0,statusValues.has(data.status)?data.status:"draft",Number.isInteger(data.sortOrder)?data.sortOrder:0,now(),themeMatch[1]).run(); } catch { return json({ error: "The slug must be unique." }, 409); } await audit(db,actor,"update","theme",themeMatch[1]); return json({ ok:true }); }
  if (themeMatch && method === "DELETE") { await db.prepare("DELETE FROM themes WHERE id=?").bind(themeMatch[1]).run(); await audit(db,actor,"delete","theme",themeMatch[1]); return json({ ok:true }); }
  if (path === "categories" && method === "GET") return json((await db.prepare("SELECT c.*, COUNT(pc.page_id) AS page_count FROM categories c LEFT JOIN page_categories pc ON pc.category_id=c.id GROUP BY c.id ORDER BY c.sort_order, c.name").all()).results);
  if (path === "categories" && method === "POST") { const data = await body(context.request); if (!text(data.name)||!text(data.slug)) return json({error:"Name and slug are required."},422); const categoryId=id(); try { await db.prepare("INSERT INTO categories (id,name,slug,description,sort_order,status) VALUES (?,?,?,?,?,?)").bind(categoryId,text(data.name),text(data.slug),text(data.description),Number.isInteger(data.sortOrder)?data.sortOrder:0,statusValues.has(data.status)?data.status:"draft").run(); } catch { return json({error:"The slug must be unique."},409); } await audit(db,actor,"create","category",categoryId); return json({id:categoryId},201); }
  const categoryMatch = path.match(/^categories\/([^/]+)$/);
  if (categoryMatch && method === "PATCH") { const data=await body(context.request); if (!text(data.name)||!text(data.slug)) return json({error:"Name and slug are required."},422); try { await db.prepare("UPDATE categories SET name=?,slug=?,description=?,sort_order=?,status=?,updated_at=? WHERE id=?").bind(text(data.name),text(data.slug),text(data.description),Number.isInteger(data.sortOrder)?data.sortOrder:0,statusValues.has(data.status)?data.status:"draft",now(),categoryMatch[1]).run(); } catch { return json({error:"The slug must be unique."},409); } await audit(db,actor,"update","category",categoryMatch[1]); return json({ok:true}); }
  if (categoryMatch && method === "DELETE") { await db.prepare("DELETE FROM categories WHERE id=?").bind(categoryMatch[1]).run(); await audit(db,actor,"delete","category",categoryMatch[1]); return json({ok:true}); }
  if (path === "product-links" && method === "GET") return json((await db.prepare("SELECT l.*, p.title, p.slug, p.thumbnail_url FROM product_links l JOIN coloring_pages p ON p.id=l.page_id ORDER BY l.updated_at DESC").all()).results);
  if (path === "product-links" && method === "POST") { const data=await body(context.request); if (!text(data.pageId)||!text(data.platform)||!text(data.url)) return json({error:"Page, platform, and URL are required."},422); const linkId=id(); await db.prepare("INSERT INTO product_links (id,page_id,platform,market,label,url,enabled,sort_order) VALUES (?,?,?,?,?,?,?,?)").bind(linkId,text(data.pageId),text(data.platform),text(data.market)||null,text(data.label),text(data.url),data.enabled===false?0:1,Number.isInteger(data.sortOrder)?data.sortOrder:0).run(); await audit(db,actor,"create","product_link",linkId); return json({id:linkId},201); }
  const linkMatch=path.match(/^product-links\/([^/]+)$/);
  if (linkMatch && method === "PATCH") { const data=await body(context.request); if (!text(data.pageId)||!text(data.platform)||!text(data.url)) return json({error:"Page, platform, and URL are required."},422); await db.prepare("UPDATE product_links SET page_id=?,platform=?,market=?,label=?,url=?,enabled=?,sort_order=?,updated_at=? WHERE id=?").bind(text(data.pageId),text(data.platform),text(data.market)||null,text(data.label),text(data.url),data.enabled===false?0:1,Number.isInteger(data.sortOrder)?data.sortOrder:0,now(),linkMatch[1]).run(); await audit(db,actor,"update","product_link",linkMatch[1]); return json({ok:true}); }
  if (linkMatch && method === "DELETE") { await db.prepare("DELETE FROM product_links WHERE id=?").bind(linkMatch[1]).run(); await audit(db,actor,"delete","product_link",linkMatch[1]); return json({ok:true}); }
  if (path === "relationships" && method === "POST") { const data=await body(context.request); const pageIds=Array.isArray(data.pageIds)?data.pageIds.filter((value)=>typeof value==="string"):[]; const targetId=text(data.targetId); if(!pageIds.length||!targetId) return json({error:"Pages and a target are required."},422); const action=text(data.action); const statements=[]; for(const pageId of pageIds) { if(action==="set_category") statements.push(db.prepare("DELETE FROM page_categories WHERE page_id=?").bind(pageId),db.prepare("INSERT OR REPLACE INTO page_categories (page_id,category_id,is_primary) VALUES (?,?,1)").bind(pageId,targetId)); if(action==="assign_theme") statements.push(db.prepare("INSERT OR IGNORE INTO page_themes (page_id,theme_id) VALUES (?,?)").bind(pageId,targetId)); if(action==="remove_theme") statements.push(db.prepare("DELETE FROM page_themes WHERE page_id=? AND theme_id=?").bind(pageId,targetId)); } if(!statements.length) return json({error:"Unsupported relationship action."},422); await db.batch(statements); await audit(db,actor,action,"coloring_page",null,{pageIds,targetId}); return json({ok:true}); }
  if (path === "media" && method === "GET") return json((await db.prepare("SELECT m.*, CASE WHEN m.url IN (SELECT line_art_url FROM coloring_pages UNION SELECT color_reference_url FROM coloring_pages UNION SELECT finished_url FROM coloring_pages UNION SELECT thumbnail_url FROM coloring_pages) THEN 1 ELSE 0 END AS in_use FROM media m ORDER BY m.created_at DESC").all()).results);
  return json({ error: "Route not found." }, 404);
}

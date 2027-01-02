const PAGES = new Set([
  "/go/fiverr",
  "/go/line",
  "/go/etsy",
  "/go/etsy-worksheet",
  "/th/go/fiverr",
  "/th/go/line",
  "/th/go/etsy",
  "/th/go/etsy-worksheet",
]);

const ALLOWED = new Set([
  "easyresearch-site.chanayus-kumsom.workers.dev",
  "google.com",
  "www.google.com",
  "bing.com",
  "www.bing.com",
  "facebook.com",
  "l.facebook.com",
  "lm.facebook.com",
  "line.me",
  "t.co",
  "x.com",
  "youtube.com",
  "www.youtube.com",
  "tiktok.com",
  "www.tiktok.com",
  "mail.google.com",
  "outlook.live.com",
]);

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS go_clicks (
  day TEXT NOT NULL,
  page TEXT NOT NULL,
  ref TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, page, ref)
)`;

function referrerBucket(request) {
  const raw = request.headers.get("referer");
  if (!raw) return "direct";
  let host;
  try {
    host = new URL(raw).hostname.toLowerCase().replace(/\.$/, "");
  } catch {
    return "other";
  }
  if (!host || host.length > 253) return "other";
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":")) return "other";
  return ALLOWED.has(host) ? host : "other";
}

function utcDay(date) {
  return date.toISOString().slice(0, 10);
}

async function ensureTable(db) {
  await db.prepare(CREATE_TABLE).run();
}

async function countOpen(request, env) {
  const page = new URL(request.url).pathname;
  if (!PAGES.has(page) || !env.DB) return;
  const day = utcDay(new Date());
  const ref = referrerBucket(request);
  await ensureTable(env.DB);
  await env.DB.prepare(
    `INSERT INTO go_clicks (day, page, ref, count) VALUES (?, ?, ?, 1)
     ON CONFLICT(day, page, ref) DO UPDATE SET count = count + 1`
  )
    .bind(day, page, ref)
    .run();
}

async function deleteOldRows(env) {
  if (!env.DB) return;
  await ensureTable(env.DB);
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - 13);
  await env.DB.prepare("DELETE FROM go_clicks WHERE day < ?")
    .bind(utcDay(cutoff))
    .run();
}

export default {
  async fetch(request, env, ctx) {
    ctx.waitUntil(countOpen(request, env).catch(() => {}));
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(deleteOldRows(env).catch(() => {}));
  },
};

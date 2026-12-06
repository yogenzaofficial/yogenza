// Yogenza Worker: serves the site (static assets) and mints LiveKit room tokens for the TEST version.
// Secrets (set in Cloudflare, never in this repo): LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET, TEST_CODE.
// TEST ONLY: there are no real accounts yet, so the shared TEST_CODE is the only gate. Replace with
// server-side sign-in and a booking check before any real student uses it.

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const enc = (obj) => b64url(new TextEncoder().encode(JSON.stringify(obj)));

export async function sign(payload, secret) {
  const head = enc({ alg: "HS256", typ: "JWT" }) + "." + enc(payload);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return head + "." + b64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(head)));
}

const configured = (env) => !!(env.LIVEKIT_URL && env.LIVEKIT_API_KEY && env.LIVEKIT_API_SECRET && env.TEST_CODE);

async function token(request, env) {
  if (!configured(env)) return json({ error: "not_configured" }, 503);
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: "bad_origin" }, 403);
  let b;
  try { b = await request.json(); } catch { return json({ error: "bad_request" }, 400); }
  if (!b || typeof b.code !== "string" || b.code.trim() !== env.TEST_CODE.trim()) return json({ error: "bad_code" }, 401);
  const role = b.role === "teacher" ? "teacher" : "student";
  const room = String(b.room || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
  const name = String(b.name || "Guest").slice(0, 40);
  if (!room) return json({ error: "bad_request" }, 400);
  const identity = `${role}-${crypto.randomUUID().slice(0, 8)}`;
  const now = Math.floor(Date.now() / 1000);
  const video = { room: `yz-test-${room}`, roomJoin: true, canSubscribe: true, canPublish: true, canPublishData: true };
  if (role === "student") video.canPublishSources = ["camera"]; // students are muted by design
  const jwt = await sign({ iss: env.LIVEKIT_API_KEY.trim(), sub: identity, name, nbf: now - 10, exp: now + 2 * 3600, video }, env.LIVEKIT_API_SECRET.trim());
  const out = { url: env.LIVEKIT_URL.trim(), token: jwt, identity };
  if (role === "teacher") out.modKey = await modKey(env, identity, room); // lets this teacher (only) use /api/moderate
  return json(out);
}

async function modKey(env, identity, room) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.LIVEKIT_API_SECRET.trim()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`mod:${identity}:${room}`)));
}

// LiveKit server API (Twirp over HTTPS) with a short-lived admin token for one room.
async function roomService(env, method, body, room) {
  const now = Math.floor(Date.now() / 1000);
  const jwt = await sign({ iss: env.LIVEKIT_API_KEY.trim(), nbf: now - 10, exp: now + 60, video: { roomAdmin: true, room } }, env.LIVEKIT_API_SECRET.trim());
  const host = env.LIVEKIT_URL.trim().replace(/^wss:/, "https:").replace(/^ws:/, "http:").replace(/\/+$/, "");
  const r = await fetch(`${host}/twirp/livekit.RoomService/${method}`, { method: "POST", headers: { authorization: `Bearer ${jwt}`, "content-type": "application/json" }, body: JSON.stringify(body) });
  return r.ok ? r.json().catch(() => ({})) : Promise.reject(new Error(`livekit ${r.status}`));
}

const perm = (sources) => ({ can_subscribe: true, can_publish: true, can_publish_data: true, can_publish_sources: sources });

async function moderate(request, env) {
  if (!configured(env)) return json({ error: "not_configured" }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: "bad_request" }, 400); }
  if (!b || typeof b.code !== "string" || b.code.trim() !== env.TEST_CODE.trim()) return json({ error: "bad_code" }, 401);
  const roomShort = String(b.room || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
  const by = String(b.by || "");
  if (!by.startsWith("teacher-") || !roomShort || b.modKey !== (await modKey(env, by, roomShort))) return json({ error: "forbidden" }, 403);
  const room = `yz-test-${roomShort}`;
  const identity = String(b.identity || "");
  if (identity && !identity.startsWith("student-")) return json({ error: "students_only" }, 400);
  try {
    if (b.action === "remove") await roomService(env, "RemoveParticipant", { room, identity }, room);
    else if (b.action === "speak") await roomService(env, "UpdateParticipant", { room, identity, permission: perm(["CAMERA", "MICROPHONE"]) }, room);
    else if (b.action === "unspeak") await roomService(env, "UpdateParticipant", { room, identity, permission: perm(["CAMERA"]) }, room);
    else if (b.action === "camoff") await roomService(env, "MutePublishedTrack", { room, identity, track_sid: String(b.trackSid || ""), muted: true }, room);
    else if (b.action === "muteall") {
      const list = await roomService(env, "ListParticipants", { room }, room);
      await Promise.all((list.participants || []).filter((p) => String(p.identity).startsWith("student-")).map((p) => roomService(env, "UpdateParticipant", { room, identity: p.identity, permission: perm(["CAMERA"]) }, room)));
    } else return json({ error: "bad_action" }, 400);
    return json({ ok: true });
  } catch {
    return json({ error: "livekit_failed" }, 502);
  }
}

// ---------------------------------------------------------------- payments (Razorpay)
// Secrets: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET. Test keys (rzp_test_) first.
// Prices are ALL-INCLUSIVE (owner, 2026-12-05): the student pays exactly this. The SERVER decides the amount,
// never the browser. Keep in step with the app's seed plans ("Balanced" level).
const PRICES = { // coins + membership (owner, 2026-12-06); same as the app's seed. All-inclusive.
  single: { INR: 399, USD: 7 }, c5: { INR: 1499, USD: 25 }, c12: { INR: 2999, USD: 55 }, c30: { INR: 5999, USD: 99 },
  w1: { INR: 1099, USD: 13 }, w2: { INR: 2099, USD: 22 }, w3: { INR: 3199, USD: 29 },
  m1: { INR: 4499, USD: 49 }, m2: { INR: 8999, USD: 89 }, m3: { INR: 13499, USD: 129 }, replay: { INR: 299, USD: 4 },
};
// EUR/GBP/AUD/CAD = the dollar price at the school's rates (main site content/currency.ts), rounded UP. Same as the app.
const FX = { EUR: 0.94, GBP: 0.81, AUD: 1.55, CAD: 1.4 };
const CURRENCIES = ["INR", "USD", "EUR", "GBP", "AUD", "CAD"];
// Recorded courses (SAMPLE prices, same as the app's LIB): course only ("basic") and course + certificate ("full").
const COURSES = { ytt200: [[9999, 199], [14999, 299]], ytt100: [[5999, 119], [8999, 179]], ytt300: [[14999, 299], [21999, 449]], breath: [[1499, 29], [2499, 49]], meditate: [[1299, 25], [2199, 39]], sutras: [[1499, 29], [2499, 49]], anatomy: [[1499, 29], [2499, 49]], hatha30: [[1999, 39], null] };
for (const [id, [b, f]] of Object.entries(COURSES)) {
  PRICES[`course:${id}:basic`] = { INR: b[0], USD: b[1] };
  if (f) { PRICES[`course:${id}:full`] = { INR: f[0], USD: f[1] }; PRICES[`course:${id}:upgrade`] = { INR: f[0] - b[0], USD: f[1] - b[1] }; }
}
// Customize my plan: "custom:D:K" = D class days (2-26) x K classes a day (1 up to the schedule, max 10). Same formula as the app; never below Rs 175 / $2 a class.
function customPrice(item) {
  const m = /^custom:(\d+):(\d+)$/.exec(item); if (!m) return null; const D = +m[1], K = +m[2]; if (D < 2 || D > 26 || K < 1 || K > 10) return null; // K up to 10: the app limits it to the live schedule
  const N = D * K; return { INR: Math.ceil(Math.max(175, 399 * Math.pow(N, -0.27)) * N / 10) * 10 - 1, USD: Math.ceil(Math.max(2, 7 * Math.pow(N, -0.37)) * N) };
}
const priceOf = (item) => PRICES[item] || customPrice(item);
const priceFor = (item, cur) => { const p = priceOf(item); return cur === "INR" ? p.INR : cur === "USD" ? p.USD : Math.ceil(p.USD * FX[cur]); };
const payConfigured = (env) => !!(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
const rzpAuth = (env) => "Basic " + btoa(env.RAZORPAY_KEY_ID.trim() + ":" + env.RAZORPAY_KEY_SECRET.trim());
async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg)))].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const sameHex = (a, b) => { a = String(a || ""); b = String(b || ""); if (a.length !== b.length || !a.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const sameOrigin = (request) => { const o = request.headers.get("origin"); return !o || new URL(o).host === new URL(request.url).host; };

async function payOrder(request, env) {
  if (!payConfigured(env)) return json({ error: "not_configured" }, 503);
  if (!sameOrigin(request)) return json({ error: "bad_origin" }, 403);
  let b; try { b = await request.json(); } catch { return json({ error: "bad_request" }, 400); }
  // one order can hold the plan plus add-ons chosen at checkout (max 5, no repeats); every price is set here, never by the browser
  const items = (Array.isArray(b && b.items) ? b.items : [b && b.item]).map((x) => String(x || "")).slice(0, 5), cur = CURRENCIES.includes(b && b.cur) ? b.cur : "INR";
  if (!items.length || items.some((x) => !priceOf(x)) || new Set(items).size !== items.length) return json({ error: "bad_item" }, 400);
  const item = items.join(","), amount = Math.round(items.reduce((a, x) => a + priceFor(x, cur), 0) * 100); // paise / cents
  const r = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { authorization: rzpAuth(env), "content-type": "application/json" },
    body: JSON.stringify({ amount, currency: cur, receipt: "yz_" + crypto.randomUUID().slice(0, 12), notes: { app: "yogenza", item } }) });
  const o = await r.json().catch(() => ({}));
  if (!r.ok || !o.id) return json({ error: "razorpay_failed" }, 502);
  return json({ keyId: env.RAZORPAY_KEY_ID.trim(), orderId: o.id, amount, currency: cur });
}

// The browser hands back Razorpay's signature; we check it with our secret and read the order from Razorpay itself.
async function payVerify(request, env) {
  if (!payConfigured(env)) return json({ error: "not_configured" }, 503);
  if (!sameOrigin(request)) return json({ error: "bad_origin" }, 403);
  let b; try { b = await request.json(); } catch { return json({ error: "bad_request" }, 400); }
  const orderId = String(b && b.orderId || ""), paymentId = String(b && b.paymentId || "");
  const ok = sameHex(await hmacHex(env.RAZORPAY_KEY_SECRET.trim(), orderId + "|" + paymentId), b && b.signature);
  if (!ok) return json({ error: "bad_signature" }, 400);
  const r = await fetch("https://api.razorpay.com/v1/orders/" + encodeURIComponent(orderId), { headers: { authorization: rzpAuth(env) } });
  const o = await r.json().catch(() => ({}));
  if (!r.ok || !o.notes || o.notes.app !== "yogenza") return json({ error: "unknown_order" }, 400);
  return json({ ok: true, item: o.notes.item, currency: o.currency, amount: o.amount / 100, paymentId, test: env.RAZORPAY_KEY_ID.trim().startsWith("rzp_test_") });
}

// Razorpay sends EVERY payment on the account here, including hariomonlineyogaclasses.com's: only orders marked
// notes.app = "yogenza" are ours; everything else is acknowledged and ignored. (Storing them comes with the database.)
async function payWebhook(request, env) {
  if (!env.RAZORPAY_WEBHOOK_SECRET) return json({ error: "not_configured" }, 503);
  const raw = await request.text();
  if (!sameHex(await hmacHex(env.RAZORPAY_WEBHOOK_SECRET.trim(), raw), request.headers.get("x-razorpay-signature"))) return json({ error: "bad_signature" }, 400);
  let e; try { e = JSON.parse(raw); } catch { return json({ error: "bad_request" }, 400); }
  const ent = (e.payload && (e.payload.payment || e.payload.order || e.payload.refund) || {}).entity || {};
  const ours = ent.notes && ent.notes.app === "yogenza";
  return json({ ok: true, ours: !!ours });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/status") return json({ video: configured(env), pay: payConfigured(env), payTest: payConfigured(env) && env.RAZORPAY_KEY_ID.trim().startsWith("rzp_test_") });
    if (pathname === "/api/pay/order") return request.method === "POST" ? payOrder(request, env) : json({ error: "method" }, 405);
    if (pathname === "/api/pay/verify") return request.method === "POST" ? payVerify(request, env) : json({ error: "method" }, 405);
    if (pathname === "/api/pay/webhook") return request.method === "POST" ? payWebhook(request, env) : json({ error: "method" }, 405);
    if (pathname === "/api/token") return request.method === "POST" ? token(request, env) : json({ error: "method" }, 405);
    if (pathname === "/api/moderate") return request.method === "POST" ? moderate(request, env) : json({ error: "method" }, 405);
    if (pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

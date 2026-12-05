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

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/status") return json({ video: configured(env) });
    if (pathname === "/api/token") return request.method === "POST" ? token(request, env) : json({ error: "method" }, 405);
    if (pathname === "/api/moderate") return request.method === "POST" ? moderate(request, env) : json({ error: "method" }, 405);
    if (pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

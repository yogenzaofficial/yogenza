/* Yogenza live class engine (LiveKit). Plain JS, no build step.
   Features, as on hariomonlineyogaclasses.com: tap-to-hear (iPhones block sound until a tap), class chat with
   contact details hidden, people list with raised hands, teacher controls (let a student speak, turn off a
   student camera, remove), and a whiteboard the teacher draws on and everyone sees.
   If the server has no keys, or the library cannot load, the app keeps its simulated room and says so. */
window.YZLive = (() => {
  const TOPIC = "yz";
  let room = null, onChange = () => {}, attempt = 0, auth = null, L = null;
  const vids = new Map(); // identity -> <video> of that person's camera (or screen)
  const audios = [];
  const S = { state: "off", msg: "", role: null, me: "", canHear: true, canSpeak: false, micOn: false, camOn: false, screenOn: false,
    hands: new Set(), chat: [], unread: 0, chatOpen: false, boardOpen: false, strokes: [], startedAt: 0 };
  const isTeacher = (id) => String(id || "").startsWith("teacher-");
  let tick = 0; // one screen update per frame at most, however many messages arrive
  const changed = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; onChange(); }); };
  const set = (state, msg = "") => { S.state = state; S.msg = msg; changed(); };
  const lib = () => window.LivekitClient ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement("script"); s.src = "vendor/livekit-client-2.24.1.umd.js"; s.onload = res; s.onerror = () => rej(new Error("library")); document.head.appendChild(s); });

  // ---------- chat: contact details are hidden, so classes and payments stay on Yogenza
  const HIDDEN = "[hidden]";
  const PATTERNS = [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/gi, /[\w.+-]+\s*[[(]?\s*\bat\b\s*[\])]?\s*[\w-]+\s*[[(]?\s*\bdot\b\s*[\])]?\s*(?:com|in|net|org|co|io|me)\b/gi,
    /\b(?:https?:\/\/|www\.)[^\s<>"]+/gi, /\b[a-z0-9][a-z0-9-]*(?:\.[a-z0-9-]+)*\.(?:com|net|org|in|io|me|co|app|link|ly|info|biz|site|online|page|uk|us|au|ca)\b(?:\/[^\s<>"]*)?/gi,
    /\+?\d(?:[\s().-]{0,3}\d){8,}/g, /(?<![\w.])@[a-z0-9_.]{3,}/gi,
    /\b(?:whats\s?app|watsapp|telegram|viber|wechat|skype|zoom|google\s?meet|instagram|insta|facebook|fb|snapchat|tiktok|gmail|hotmail|yahoo|outlook|g\s?pay|google\s?pay|phone\s?pe|paytm|upi)\b/gi];
  const mask = (t) => PATTERNS.reduce((s, re) => s.replace(re, (m) => (/^(?:https?:\/\/)?(?:www\.)?yogenza\.com/i.test(m) ? m : HIDDEN)), String(t).slice(0, 400));

  // ---------- messages between phones (LiveKit text streams)
  const send = (obj, to) => { if (room && S.state === "on") room.localParticipant.sendText(JSON.stringify(obj), { topic: TOPIC, destinationIdentities: to }).catch(() => {}); };
  function onMessage(m, from) {
    const p = room && room.remoteParticipants.get(from);
    const who = (p && p.name) || "Someone";
    if (m.t === "chat") { S.chat.push({ who, text: mask(m.text), at: Date.now(), teacher: isTeacher(from) }); if (!S.chatOpen) S.unread++; }
    else if (m.t === "hand") m.up ? S.hands.add(from) : S.hands.delete(from);
    else if (isTeacher(from)) { // only the teacher controls the board
      if (m.t === "board-open") S.boardOpen = !!m.open;
      else if (m.t === "board") { S.strokes = Array.isArray(m.strokes) ? m.strokes : []; S.boardOpen = !!m.open; }
      else if (m.t === "pts") { addPoints(m); return drawBoard(); } // ink only touches the canvas, never the screen
      else if (m.t === "undo") { S.strokes = S.strokes.filter((s) => s.id !== m.id); return drawBoard(); }
      else if (m.t === "clear") { S.strokes = []; return drawBoard(); }
      drawBoard();
    }
    changed();
  }

  // ---------- joining
  async function join({ role, name, code, roomName, onUpdate }) {
    await leave();
    const mine = ++attempt;
    onChange = onUpdate; S.role = role; S.chat = []; S.unread = 0; S.hands = new Set(); S.strokes = []; S.boardOpen = false; S.canSpeak = role === "teacher"; S.micOn = S.camOn = S.screenOn = false;
    set("connecting", "Connecting…");
    try {
      const r = await fetch("/api/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ role, name, code, room: roomName }) });
      const d = await r.json().catch(() => ({}));
      if (mine !== attempt) return;
      if (r.status === 401) return set("badcode", "That test code is not right.");
      if (!r.ok) return set("sim", "Live video is not switched on yet: this is the simulated room.");
      auth = { code, room: roomName, by: d.identity, modKey: d.modKey || "" };
      await lib();
      if (mine !== attempt) return;
      L = window.LivekitClient;
      const rm = new L.Room({ adaptiveStream: true, dynacast: true, videoCaptureDefaults: { resolution: L.VideoPresets.h720.resolution, facingMode: "user" }, audioCaptureDefaults: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      room = rm;
      const E = L.RoomEvent;
      rm.on(E.TrackSubscribed, (track, pub, p) => {
        if (track.kind === "audio") { const a = track.attach(); a.setAttribute("playsinline", ""); a.hidden = true; document.body.appendChild(a); audios.push(a); }
        else { const v = track.attach(); v.setAttribute("playsinline", ""); v.muted = true; vids.set(p.identity, v); }
        changed();
      });
      rm.on(E.TrackUnsubscribed, (track, pub, p) => { track.detach().forEach((el) => el.remove()); if (track.kind === "video") vids.delete(p.identity); changed(); });
      rm.on(E.TrackMuted, changed); rm.on(E.TrackUnmuted, changed);
      rm.on(E.ParticipantConnected, (p) => { if (S.role === "teacher") send({ t: "board", strokes: S.strokes, open: S.boardOpen }, [p.identity]); changed(); });
      rm.on(E.ParticipantDisconnected, (p) => { S.hands.delete(p.identity); vids.delete(p.identity); changed(); });
      rm.on(E.AudioPlaybackStatusChanged, () => { S.canHear = rm.canPlaybackAudio; changed(); });
      rm.on(E.ParticipantPermissionsChanged, (prev, p) => {
        if (p && p !== rm.localParticipant) return;
        const srcs = (rm.localParticipant.permissions && rm.localParticipant.permissions.canPublishSources) || [];
        S.canSpeak = S.role === "teacher" || srcs.length === 0 || srcs.includes(2) || srcs.includes("MICROPHONE");
        if (!S.canSpeak && S.micOn) { S.micOn = false; rm.localParticipant.setMicrophoneEnabled(false).catch(() => {}); }
        if (S.role === "student") S.msg = S.canSpeak ? "Your teacher lets you speak. Tap the mic." : "";
        changed();
      });
      rm.on(E.Reconnecting, () => { S.msg = "Weak connection, reconnecting…"; changed(); });
      rm.on(E.Reconnected, () => { S.msg = ""; changed(); });
      rm.on(E.Disconnected, (reason) => { if (room === rm) { room = null; set("ended", reason === 4 ? "Your teacher removed you from this class." : "You left the class."); } });
      rm.registerTextStreamHandler(TOPIC, async (reader, info) => { try { onMessage(JSON.parse(await reader.readAll()), info.identity); } catch {} });
      await rm.connect(d.url, d.token);
      if (mine !== attempt) return rm.disconnect();
      S.me = rm.localParticipant.identity; S.startedAt = Date.now();
      if (role === "teacher") { await rm.localParticipant.setCameraEnabled(true); await rm.localParticipant.setMicrophoneEnabled(true); S.camOn = S.micOn = true; selfVideo(); }
      else {
        const only = () => rm.localParticipant.setTrackSubscriptionPermissions(false, [...rm.remoteParticipants.keys()].filter(isTeacher).map((participantIdentity) => ({ participantIdentity, allowAll: true })));
        only(); rm.on(E.ParticipantConnected, only);
      }
      S.canHear = rm.canPlaybackAudio;
      S.state = "on"; S.msg = ""; changed();
    } catch (e) {
      if (mine !== attempt) return;
      const m = String((e && (e.name + " " + e.message)) || e);
      await leave();
      set("sim", /permission|notallowed/i.test(m) ? "Camera or microphone was blocked. Allow it in Settings and try again." : "Could not connect to live video: this is the simulated room.");
    }
  }
  function selfVideo() {
    const pubs = room ? [...room.localParticipant.videoTrackPublications.values()] : [];
    const pub = pubs.find((p) => p.source === "screen_share" && p.track) || pubs.find((p) => p.track && !p.isMuted);
    if (pub) { const v = pub.track.attach(); v.muted = true; v.setAttribute("playsinline", ""); vids.set("self", v); } else vids.delete("self");
  }
  async function leave() {
    attempt++; const r = room; room = null;
    vids.clear(); audios.splice(0).forEach((a) => a.remove());
    if (S.state !== "ended") { S.state = "off"; S.msg = ""; }
    if (r) await r.disconnect().catch(() => {});
  }

  // ---------- controls
  async function startAudio() { if (!room) return; try { await room.startAudio(); } catch {} S.canHear = room.canPlaybackAudio; changed(); }
  async function mic(on) { if (!room || !S.canSpeak) return; try { await room.localParticipant.setMicrophoneEnabled(on); S.micOn = on; } catch { S.msg = "Microphone was blocked."; } changed(); }
  async function camera(on) { if (!room) return; try { await room.localParticipant.setCameraEnabled(on); S.camOn = on; selfVideo(); } catch { S.msg = "Camera was blocked."; } changed(); }
  async function screen(on) { if (!room) return; try { await room.localParticipant.setScreenShareEnabled(on, { audio: true }); S.screenOn = on; selfVideo(); } catch { S.screenOn = false; } changed(); }
  const canShare = () => !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !/iPhone|iPad|Android/i.test(navigator.userAgent);
  function hand(up) { if (up) S.hands.add(S.me); else S.hands.delete(S.me); send({ t: "hand", up }); changed(); }
  function chat(text) { const t = mask(text); S.chat.push({ who: "You", text: t, at: Date.now(), me: true, teacher: S.role === "teacher" }); send({ t: "chat", text }); changed(); }
  function openChat(open) { S.chatOpen = open; if (open) S.unread = 0; }
  async function moderate(action, identity, trackSid) {
    if (!auth) return false;
    try { const r = await fetch("/api/moderate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...auth, action, identity, trackSid }) }); return r.ok; } catch { return false; }
  }

  // ---------- people
  function people() {
    if (!room) return [];
    const row = (p, local) => {
      const camPub = [...p.videoTrackPublications.values()].find((x) => x.source === "camera");
      const mic = [...p.audioTrackPublications.values()].some((x) => !x.isMuted);
      const srcs = (p.permissions && p.permissions.canPublishSources) || [];
      return { id: p.identity, name: local ? "You" : p.name || "Guest", teacher: isTeacher(p.identity), local, cam: !!camPub && !camPub.isMuted, camSid: camPub && camPub.trackSid, mic, hand: S.hands.has(p.identity), speak: srcs.includes(2) || srcs.includes("MICROPHONE") };
    };
    const list = [row(room.localParticipant, true), ...[...room.remoteParticipants.values()].map((p) => row(p, false))];
    return list.sort((a, b) => (b.teacher - a.teacher) || (b.hand - a.hand) || a.name.localeCompare(b.name));
  }

  // ---------- whiteboard: one canvas node survives the app's redraws
  const BW = 1200, BH = 1200; // square virtual board: fits a phone held upright and a laptop
  const cv = document.createElement("canvas"); cv.className = "board-cv";
  const tool = { color: "#262926", width: 6, eraser: false };
  const ink = document.createElement("canvas"); // reused offscreen layer (the eraser cuts ink, not the paper)
  let cur = null, flushT = null, drawQ = 0;
  function fit() { const r = cv.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1); if (r.width && (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr))) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); } }
  function view() { const k = Math.min(cv.width / BW, cv.height / BH); return { k, ox: (cv.width - BW * k) / 2, oy: (cv.height - BH * k) / 2 }; }
  function drawStroke(g, s, v) {
    if (!s.pts || !s.pts.length) return;
    g.save(); g.lineCap = g.lineJoin = "round"; g.lineWidth = s.w * v.k;
    g.globalCompositeOperation = s.e ? "destination-out" : "source-over"; g.strokeStyle = s.c; g.fillStyle = s.c;
    g.beginPath(); const [x0, y0] = s.pts[0]; g.moveTo(v.ox + x0 * v.k, v.oy + y0 * v.k);
    if (s.pts.length === 1) { g.arc(v.ox + x0 * v.k, v.oy + y0 * v.k, (s.w * v.k) / 2, 0, 7); g.fill(); }
    else { for (const [x, y] of s.pts.slice(1)) g.lineTo(v.ox + x * v.k, v.oy + y * v.k); g.stroke(); }
    g.restore();
  }
  function drawBoard() { if (!drawQ) drawQ = requestAnimationFrame(() => { drawQ = 0; paint(); }); }
  function paint() {
    if (!cv.isConnected) return; fit(); const g = cv.getContext("2d"), v = view();
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#fffdf9"; g.fillRect(v.ox, v.oy, BW * v.k, BH * v.k);
    if (ink.width !== cv.width || ink.height !== cv.height) { ink.width = cv.width; ink.height = cv.height; }
    const ig = ink.getContext("2d"); ig.clearRect(0, 0, ink.width, ink.height);
    ig.save(); ig.beginPath(); ig.rect(v.ox, v.oy, BW * v.k, BH * v.k); ig.clip();
    for (const s of S.strokes) drawStroke(ig, s, v);
    ig.restore();
    g.drawImage(ink, 0, 0);
  }
  function addPoints(m) { let s = S.strokes.find((x) => x.id === m.id); if (!s) { s = { id: m.id, c: m.c, w: m.w, e: m.e, pts: [] }; S.strokes.push(s); } s.pts.push(...(m.pts || [])); }
  function toBoard(ev) { const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, v = view(); const cl = (n, m) => Math.max(0, Math.min(m, Math.round(n))); return [cl(((ev.clientX - r.left) * dpr - v.ox) / v.k, BW), cl(((ev.clientY - r.top) * dpr - v.oy) / v.k, BH)]; }
  let pending = [];
  function flush() { flushT = null; if (cur && pending.length) { send({ t: "pts", id: cur.id, c: cur.c, w: cur.w, e: cur.e, pts: pending }); pending = []; } }
  cv.addEventListener("pointerdown", (ev) => { if (S.role !== "teacher") return; cv.setPointerCapture(ev.pointerId); const p = toBoard(ev); cur = { id: Math.random().toString(36).slice(2, 9), c: tool.color, w: tool.eraser ? 40 : tool.width, e: tool.eraser, pts: [p] }; S.strokes.push(cur); pending = [p]; drawBoard(); ev.preventDefault(); });
  cv.addEventListener("pointermove", (ev) => { if (!cur) return; const p = toBoard(ev); cur.pts.push(p); pending.push(p); drawBoard(); if (!flushT) flushT = setTimeout(flush, 90); });
  const end = () => { if (!cur) return; flush(); cur = null; };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => drawBoard());
  const board = {
    open(o) { S.boardOpen = o; send({ t: "board-open", open: o }); changed(); },
    setTool(t) { Object.assign(tool, t); },
    get tool() { return tool; },
    undo() { const s = S.strokes.pop(); if (s) { send({ t: "undo", id: s.id }); drawBoard(); changed(); } },
    clear() { S.strokes = []; send({ t: "clear" }); drawBoard(); changed(); },
  };

  // the app redraws its screens; put the same video elements and board canvas back each time
  function mount(root) {
    root.querySelectorAll("[data-lk-v]").forEach((box) => { const v = vids.get(box.dataset.lkV); if (v) { if (box.firstChild !== v) box.replaceChildren(v); if (v.paused) v.play().catch(() => {}); } else if (box.firstChild) box.replaceChildren(); });
    const b = root.querySelector("[data-lk-board]"); if (b) { if (b.firstChild !== cv) b.replaceChildren(cv); drawBoard(); } // refits if a panel opened
    const m = root.querySelector(".lk-msgs"); if (m) m.scrollTop = m.scrollHeight;
  }
  return { S, mask, join, leave, startAudio, mic, camera, screen, canShare, hand, chat, openChat, moderate, people, board, mount, has: (id) => vids.has(id), teacherId: () => (room ? [...room.remoteParticipants.keys()].find(isTeacher) : null) };
})();

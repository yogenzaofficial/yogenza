/* Real video for the test class, via LiveKit. If the server has no keys yet, or the library cannot
   load, the app keeps its simulated class room and says so. */
window.YZLive = (() => {
  let room = null, onChange = () => {}, selfEl = null, teacherEl = null, audioEls = [], attempt = 0;
  const S = { state: "off", msg: "", teacherHere: false, students: 0, hands: new Set(), chat: [], role: null };
  const set = (state, msg = "") => { S.state = state; S.msg = msg; onChange(); };
  const lib = () => window.LivekitClient ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement("script"); s.src = "vendor/livekit-client-2.24.1.umd.js"; s.onload = res; s.onerror = () => rej(new Error("library")); document.head.appendChild(s); });
  const send = (obj) => { if (room && S.state === "on") room.localParticipant.publishData(new TextEncoder().encode(JSON.stringify(obj)), { reliable: true }).catch(() => {}); };

  function refresh() {
    if (!room) return;
    const others = [...room.remoteParticipants.values()];
    S.teacherHere = others.some((p) => p.identity.startsWith("teacher-"));
    S.students = others.filter((p) => p.identity.startsWith("student-")).length + (S.role === "student" ? 1 : 0);
    for (const id of [...S.hands]) if (!room.remoteParticipants.has(id)) S.hands.delete(id);
    onChange();
  }

  async function join({ role, name, code, roomName, changed }) {
    await leave();
    const mine = ++attempt;
    onChange = changed; S.role = role; S.chat = []; S.hands = new Set();
    set("connecting", "Connecting…");
    try {
      const r = await fetch("/api/token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ role, name, code, room: roomName }) });
      const d = await r.json().catch(() => ({}));
      if (mine !== attempt) return;
      if (r.status === 401) return set("badcode", "That test code is not right.");
      if (!r.ok) return set("sim", "Live video is not switched on yet: this is the simulated room.");
      await lib();
      if (mine !== attempt) return;
      const L = window.LivekitClient;
      const rm = new L.Room({ adaptiveStream: true, dynacast: true, videoCaptureDefaults: { resolution: L.VideoPresets.h720.resolution, facingMode: "user" } });
      room = rm;
      const E = L.RoomEvent;
      rm.on(E.TrackSubscribed, (track, pub, p) => {
        if (track.kind === "audio") { const a = track.attach(); a.hidden = true; document.body.appendChild(a); audioEls.push(a); }
        else if (S.role === "student" && p.identity.startsWith("teacher-")) teacherEl = track.attach();
        refresh();
      });
      rm.on(E.TrackUnsubscribed, (track, pub, p) => { track.detach().forEach((el) => el.remove()); if (track.kind === "video" && p.identity.startsWith("teacher-")) teacherEl = null; refresh(); });
      rm.on(E.ParticipantConnected, refresh);
      rm.on(E.ParticipantDisconnected, refresh);
      rm.on(E.Reconnecting, () => { S.msg = "Weak connection, reconnecting…"; onChange(); });
      rm.on(E.Reconnected, () => { S.msg = ""; onChange(); });
      rm.on(E.Disconnected, () => { if (room === rm) set("sim", "Disconnected."); });
      rm.on(E.DataReceived, (bytes, p) => {
        let m; try { m = JSON.parse(new TextDecoder().decode(bytes)); } catch { return; }
        const who = (p && p.name) || "Someone";
        if (m.t === "chat") S.chat.push({ who, text: String(m.text).slice(0, 300) });
        if (m.t === "hand" && p) m.up ? S.hands.add(p.identity) : S.hands.delete(p.identity);
        onChange();
      });
      await rm.connect(d.url, d.token);
      if (mine !== attempt) return rm.disconnect();
      if (role === "teacher") {
        await rm.localParticipant.setCameraEnabled(true);
        await rm.localParticipant.setMicrophoneEnabled(true);
        attachSelf();
      } else {
        // a student's camera is visible to the teacher only
        const only = () => rm.localParticipant.setTrackSubscriptionPermissions(false, [...rm.remoteParticipants.keys()].filter((i) => i.startsWith("teacher-")).map((participantIdentity) => ({ participantIdentity, allowAll: true })));
        only(); rm.on(E.ParticipantConnected, only);
      }
      await rm.startAudio().catch(() => {});
      S.state = "on"; S.msg = ""; refresh();
    } catch (e) {
      if (mine !== attempt) return;
      const m = String((e && (e.name + " " + e.message)) || e);
      await leave();
      set("sim", /permission|notallowed/i.test(m) ? "Camera or microphone was blocked. Allow it and try again." : "Could not connect to live video: this is the simulated room.");
    }
  }
  function attachSelf() {
    const pub = room && [...room.localParticipant.videoTrackPublications.values()][0];
    selfEl = pub && pub.track ? pub.track.attach() : null;
    if (selfEl) selfEl.muted = true;
  }
  async function camera(on) { if (!room || S.state !== "on") return; try { await room.localParticipant.setCameraEnabled(on); attachSelf(); onChange(); } catch { S.msg = "Camera was blocked."; onChange(); } }
  async function mic(on) { if (!room) return; await room.localParticipant.setMicrophoneEnabled(on).catch(() => {}); onChange(); }
  const hand = (up) => send({ t: "hand", up });
  const chat = (text, me) => { S.chat.push({ who: me, text }); send({ t: "chat", text }); onChange(); };
  async function leave() { attempt++; const r = room; room = null; teacherEl = selfEl = null; audioEls.forEach((a) => a.remove()); audioEls = []; S.state = "off"; S.msg = ""; S.teacherHere = false; if (r) await r.disconnect().catch(() => {}); }
  // the app redraws its screens, so the same video elements are put back after every redraw
  function mount(root) {
    const t = root.querySelector("[data-lk-teacher]"); if (t && teacherEl) { t.replaceChildren(teacherEl); teacherEl.play().catch(() => {}); }
    const s = root.querySelector("[data-lk-self]"); if (s && selfEl) { s.replaceChildren(selfEl); selfEl.play().catch(() => {}); }
  }
  return { S, join, leave, camera, mic, hand, chat, mount, hasTeacherVideo: () => !!teacherEl, hasSelf: () => !!selfEl };
})();

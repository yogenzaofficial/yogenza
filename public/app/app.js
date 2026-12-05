/* Yogenza app prototype (by Hariom Yoga Vidya School). Sample data, nothing is saved.
   Live classes first. Tabs: Schedule | Replays | TODAY | Progress | Me.
   Design: "Nordic Biophilic Clay & Sage". Mascot: the octopus (8 arms = 8 limbs). */
(() => {
  const $ = (s) => document.querySelector(s);
  const P = {
    cal: "M5 5.5h14A1.5 1.5 0 0 1 20.5 7v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5z M3.5 10h17 M8 3.5v4 M16 3.5v4",
    replay: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z M10 9v6l5-3z",
    progress: "M5 20V11 M12 20V4 M19 20v-6",
    me: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5",
    play: "M8 5.5v13l11-6.5z",
    chev: "M9 6l6 6-6 6",
    x: "M6 6l12 12 M18 6L6 18",
    check: "M5 12.5l4.5 4.5L19 7.5",
    bell: "M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9 M10 20a2 2 0 0 0 4 0",
    clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 7v5l3 2",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 15.3c1.7.7 3 2.2 3.5 4.7",
    mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3 M4 4l16 16",
    cam: "M3 7.5A2.5 2.5 0 0 1 5.5 5h9A2.5 2.5 0 0 1 17 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 16.5z M17 10l4-2.5v9L17 14",
    hand: "M8 13V5.5a1.5 1.5 0 0 1 3 0V11 M11 10V4.5a1.5 1.5 0 0 1 3 0V11 M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7c-2.5 0-4-1.2-5.3-3L3 15.2a1.5 1.5 0 0 1 2.4-1.8L8 16",
    chat: "M4 5h16v11H9l-5 4z",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    card: "M5.5 5.5h13A2.5 2.5 0 0 1 21 8v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16V8a2.5 2.5 0 0 1 2.5-2.5z M3 10h18",
    globe: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
    help: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.7v.4 M12 17h.01",
    out: "M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h9",
    leaf: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14z M5 19l8-8",
  };
  const ic = (n, s = 22, w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const octo = (cls = "", c = "", st = "") => `<span class="octo ${cls}" style="${c ? `--c:${c};` : ""}${st}" aria-hidden="true"></span>`;

  // ---------- sample data ----------
  const ME = { name: "Elena", full: "Elena Rossi", email: "elena@example.com" };
  const T = {
    lakhi: ["Yogi Lakhi Ram", "img/t/lakhi.webp"],
    pramod: ["Yogi Pramod Sahoo", "img/t/pramod.webp"],
    pooja: ["Yogini Pooja", "img/t/pooja.webp"],
    abhishek: ["Yogi Abhishek Negi", "img/t/abhishek.webp"],
    devendra: ["Yogi Devendra", "img/t/devendra.webp"],
    barinder: ["Barinder Pal Singh", "img/t/barinder.webp"],
  };
  // Sample weekly timetable in India time (IST). days: 0 = Sunday.
  const SLOTS = [
    { id: "hatha", h: 6.5, t: "Traditional Hatha Yoga", style: "Hatha", len: 60, lvl: "All levels", tc: "lakhi", days: [1, 2, 3, 4, 5, 6], cap: 30 },
    { id: "pran", h: 8, t: "Pranayama & Meditation", style: "Pranayama", len: 45, lvl: "All levels", tc: "pramod", days: [1, 2, 3, 4, 5, 6], cap: 40 },
    { id: "yin", h: 12.5, t: "Yin Yoga & Yoga Nidra", style: "Yin", len: 60, lvl: "Gentle", tc: "pooja", days: [1, 2, 3, 4, 5], cap: 30 },
    { id: "ash", h: 19, t: "Ashtanga Vinyasa Flow", style: "Ashtanga", len: 60, lvl: "Intermediate", tc: "devendra", days: [1, 2, 3, 4, 5], cap: 25 },
    { id: "phil", h: 19, t: "Yoga Philosophy Circle", style: "Philosophy", len: 60, lvl: "All levels", tc: "barinder", days: [6], cap: 40 },
  ];
  const STYLES = ["All", "Hatha", "Pranayama", "Yin", "Ashtanga", "Philosophy"];
  const REPLAYS = [
    { t: "Traditional Hatha Yoga", tc: "lakhi", len: 60, ago: 1, left: 6 },
    { t: "Pranayama & Meditation", tc: "pramod", len: 45, ago: 1, left: 6 },
    { t: "Yin Yoga & Yoga Nidra", tc: "pooja", len: 60, ago: 2, left: 5 },
    { t: "Ashtanga Vinyasa Flow", tc: "devendra", len: 60, ago: 3, left: 4 },
  ];
  const COURSES = [
    { t: "Yoga for Beginners: 30 days", tc: "abhishek", pct: 40, n: "12 of 30 lessons" },
    { t: "The Breath: a Pranayama course", tc: "pramod", pct: 100, n: "Completed" },
  ];
  const LIMBS = [["Yama", "Ethics with others"], ["Niyama", "Discipline with yourself"], ["Asana", "Posture"], ["Pranayama", "Breath"], ["Pratyahara", "Turning inward"], ["Dharana", "Concentration"], ["Dhyana", "Meditation"], ["Samadhi", "Stillness"]];

  // ---------- time ----------
  const IST = 5.5 * 3600e3;
  const istNow = () => new Date(Date.now() + IST); // read with getUTC*
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return "your time zone"; } })();
  const istLabel = (h) => { const H = Math.floor(h), m = Math.round((h - H) * 60); return `${((H + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${H < 12 ? "am" : "pm"} IST`; };
  const startOf = (off, h) => { const n = istNow(); return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + off) + h * 3600e3 - IST); };
  const local = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const seats = (id, off) => { let x = 0; for (const c of id + off) x = (x * 31 + c.charCodeAt(0)) % 97; return 3 + (x % 14); };
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m}:${String(s % 60).padStart(2, "0")}`; };

  // The demo class: always starts 4 minutes after the app opens, so the whole join flow can be felt.
  const DEMO = { ...SLOTS[0], id: "demo", t: "Morning Hatha Flow", at: Date.now() + 4 * 60e3 + 20e3 };

  // ---------- state ----------
  const S = { signedIn: false, step: "start", tab: "today", layer: null, day: 0, style: "All", booked: new Set(["demo", "pran:1", "yin:2"]), cam: false, hand: false, chat: false, feel: null, streak: 14, joinedAt: 0, replay: null };
  try { if (localStorage.getItem("yz-in") === "1") S.signedIn = true; } catch {}
  const TABS = [["schedule", "Schedule", "cal"], ["replays", "Replays", "replay"], ["today", "Today", null], ["progress", "Progress", "progress"], ["me", "Me", "me"]];

  // ---------- Today ----------
  function today() {
    const left = DEMO.at - Date.now();
    const canJoin = left <= 10 * 60e3;
    const [tn, tp] = T[DEMO.tc];
    const later = []; const dow0 = istNow().getUTCDay();
    for (let off = 0; off < 7 && later.length < 3; off++) for (const s of [...SLOTS].sort((a, b) => a.h - b.h)) { const at = startOf(off, s.h); if (s.days.includes((dow0 + off) % 7) && at.getTime() > Date.now() + 15 * 60e3 && later.length < 3) later.push({ s, at, off }); }
    const wk = ["M", "T", "W", "T", "F", "S", "S"]; const todayIdx = (istNow().getUTCDay() + 6) % 7;
    return `
    <p class="hello">Namaste, ${ME.name}</p>
    <section class="card next">
      <div class="art"><img src="${tp}" alt=""><span class="pill clay">${left <= 0 ? '<span class="dot"></span>Live now' : "Your next class"}</span></div>
      <div class="body">
        <div class="t">${DEMO.t}</div>
        <div class="row" style="gap:8px"><img class="av" style="width:26px;height:26px" src="${tp}" alt=""><span class="sub">Live with ${tn} · ${DEMO.len} min</span></div>
        <div class="row sub" style="gap:6px">${ic("clock", 18)}<span>${left > 0 ? `Starts in <span class="count" data-count>${mmss(left)}</span>` : "Started, join now"}</span></div>
        <button class="btn" data-layer="wait" ${canJoin ? "" : "disabled"}>${canJoin ? "Join class" : "Join opens 10 min before"}</button>
      </div>
    </section>
    <section class="card streak">
      <div class="row"><span class="pill clay">${S.streak}-day streak 🔥</span><span class="grow"></span><span class="sub">This week</span></div>
      <div class="days">${wk.map((d, i) => `<i class="${i < todayIdx ? "on" : i === todayIdx ? "today" : ""}">${d}</i>`).join("")}</div>
    </section>
    <p class="sec">Coming up</p>
    <div class="list">${later.map(({ s, at, off }) => { const k = `${s.id}:${off}`; const b = S.booked.has(k); return `
      <div class="card mini"><span class="tm">${local(at)}<small>${off === 0 ? "Today" : off === 1 ? "Tomorrow" : at.toLocaleDateString([], { weekday: "short" })}</small></span><span><div class="t">${s.t}</div><div class="sub">${T[s.tc][0]} · ${s.len} min</div></span><button class="btn book ${b ? "booked" : ""}" data-book="${k}">${b ? ic("check", 18, 2.2) + "Booked" : "Book"}</button></div>`; }).join("")}</div>
    <section class="card sage row" style="gap:14px">${octo("", "var(--surface)", "width:74px;flex:none")}<div><b>Unlimited live classes</b><p class="sub" style="margin-top:2px">Every class and every replay, until 3 Jan 2027.</p></div></section>`;
  }

  // ---------- Schedule ----------
  function schedule() {
    const n = istNow();
    const days = [...Array(7)].map((_, i) => { const d = new Date(n.getTime() + i * 864e5); return { i, dow: d.getUTCDay(), date: d.getUTCDate(), name: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d.getUTCDay()] }; });
    const d = days[S.day];
    const slots = SLOTS.filter((s) => s.days.includes(d.dow) && (S.style === "All" || s.style === S.style)).sort((a, b) => a.h - b.h);
    const body = slots.length ? slots.map((s) => {
      const at = startOf(S.day, s.h); const k = `${s.id}:${S.day}`; const b = S.booked.has(k); const past = at.getTime() + s.len * 60e3 < Date.now(); const live = !past && at <= Date.now(); const st = seats(s.id, S.day); const [tn, tp] = T[s.tc];
      return `<article class="card cls ${past ? "past" : ""}">
        <div class="top"><span class="tm">${local(at)}<small>${istLabel(s.h)}</small></span>
          <div><div class="t">${s.t}</div><div class="meta"><span class="pill soft">${s.lvl}</span><span class="pill line">${s.len} min</span>${live ? '<span class="pill clay"><span class="dot"></span>Live</span>' : ""}</div>
          <div class="who"><img class="av" src="${tp}" alt="">${tn}</div></div></div>
        <div class="foot"><span class="row" style="gap:6px">${ic("users", 18)}${past ? "Ended" : `${st} of ${s.cap} spots left`}</span>${past ? "" : `<button class="btn book ${b ? "booked" : ""}" data-book="${k}">${b ? ic("check", 18, 2.2) + "Booked" : "Book"}</button>`}</div>
      </article>`;
    }).join("") : `<div class="empty">${octo()}<b>No live classes ${d.dow === 0 ? "on Sundays" : "for this filter"}</b><p class="sub">${d.dow === 0 ? "Rest is part of the practice. Replays are open all day." : "Try another style or day."}</p></div>`;
    return `
    <div class="week">${days.map((x) => `<button class="wd ${x.i === S.day ? "on" : ""}" data-day="${x.i}">${x.name}<b>${x.date}</b></button>`).join("")}</div>
    <div class="chips">${STYLES.map((s) => `<button class="chip ${S.style === s ? "on" : ""}" data-style="${s}">${s}</button>`).join("")}</div>
    <p class="tz">Times in your time zone (${tz}), India time below.</p>
    <div class="list">${body}</div>
    <p class="proto">Sample timetable</p>`;
  }

  // ---------- Replays ----------
  function replays() {
    return `
    <p class="sub">Missed a class? Every live class is here for 7 days.</p>
    <div class="list">${REPLAYS.map((r, i) => { const [tn, tp] = T[r.tc]; return `
      <button class="card rp" data-replay="${i}"><span class="th"><img src="${tp}" alt=""><span class="pl">${ic("play", 26, 2)}</span><span class="du">${r.len} min</span></span>
        <span><div class="t">${r.t}</div><div class="sub">${tn}</div><div class="sub" style="font-size:12px;margin-top:4px">${r.ago === 1 ? "Yesterday" : `${r.ago} days ago`} · ${r.left} days left</div></span></button>`; }).join("")}</div>
    <p class="sec">Courses</p>
    <div class="list">${COURSES.map((c) => `
      <div class="card"><div class="row"><img class="av lg" src="${T[c.tc][1]}" alt=""><div class="grow"><b>${c.t}</b><p class="sub">${T[c.tc][0]} · ${c.n}</p></div></div><div class="row" style="margin-top:12px"><div class="meter grow"><i style="width:${c.pct}%"></i></div><span class="sub">${c.pct}%</span></div></div>`).join("")}</div>`;
  }

  // ---------- Progress ----------
  function progress() {
    const lit = 3, R = 112, C = 125;
    const arcs = LIMBS.map((_, i) => { const a0 = (i * 45 - 90 + 3) * Math.PI / 180, a1 = ((i + 1) * 45 - 90 - 3) * Math.PI / 180; const p = (a) => `${C + R * Math.cos(a)} ${C + R * Math.sin(a)}`; return `<path d="M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}" stroke="${i < lit ? "#4A6356" : "#E5DFD7"}" stroke-width="14" fill="none" stroke-linecap="round"/>`; }).join("");
    const heat = [...Array(28)].map((_, i) => { const v = i > 13 ? 3 : [0, 1, 2, 0, 3, 1, 0, 2, 2, 0, 1, 3, 0, 1][i]; return `<i class="l${v}"></i>`; }).join("");
    return `
    <section class="card limbs">
      <div class="wheel"><svg viewBox="0 0 250 250">${arcs}</svg>${octo("breathe")}</div>
      <b class="h2">3 of 8 limbs lit</b>
      <p class="sub" style="text-align:center;max-width:290px">Eight arms, the eight limbs of yoga. Each one lights up as your practice grows.</p>
      <div class="lgrid">${LIMBS.map(([n, d], i) => `<div class="limb ${i < lit ? "on" : ""}"><i>${i < lit ? "✓" : i + 1}</i><span>${n}<small>${d}</small></span></div>`).join("")}</div>
    </section>
    <div class="stats"><div class="stat"><b>${S.streak}</b><span>Day streak</span></div><div class="stat"><b>23</b><span>Live classes</span></div><div class="stat"><b>19 h</b><span>Practice</span></div></div>
    <section class="card"><div class="row"><b class="grow">Last 4 weeks</b><span class="sub">Darker = longer practice</span></div><div class="heat">${heat}</div></section>`;
  }

  // ---------- Me ----------
  function me() {
    const row = (icn, t, s, attr = "") => `<button class="item" ${attr}><span class="di">${ic(icn, 20)}</span><span><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">${ic("chev", 20)}</span></button>`;
    const nb = S.booked.size;
    return `
    <section class="card row"><span class="av lg" style="display:grid;place-items:center;font-size:22px;font-weight:700;color:var(--sage-deep)">E</span><div><b style="font-size:18px">${ME.full}</b><p class="sub">${ME.email}</p></div></section>
    <section class="card sage"><p class="sub" style="text-transform:uppercase;letter-spacing:.08em;font-size:12px;font-weight:650">Your plan</p><b style="font-size:20px;display:block;margin-top:4px">Unlimited Monthly</b><p class="sub" style="margin-top:2px">Every live class and replay. Renews 3 Jan 2027.</p><button class="btn light" style="margin-top:14px;height:46px;font-size:15px" data-toast="Plans are managed on yogenza.com">Manage on yogenza.com</button></section>
    <section class="card menu">
      ${row("cal", "My bookings", `${nb} upcoming`, 'data-tab="schedule"')}
      ${row("bell", "Reminders", "24 hours and 15 minutes before", 'data-toast="Reminder settings"')}
      ${row("globe", "Time zone", tz, 'data-toast="Set automatically from your phone"')}
    </section>
    <section class="card menu">
      ${row("help", "Help", "WhatsApp the Yogenza team, in English", 'data-toast="Opens WhatsApp"')}
      ${row("leaf", "Come to Rishikesh", "Trainings and retreats at Hariom Yoga Vidya School", 'data-toast="Opens hariomyogavidyaschool.com"')}
    </section>
    <button class="btn ghost" data-signout>${ic("out", 20)}Sign out</button>
    <p class="proto">Design prototype · sample data</p>`;
  }

  // ---------- layers: waiting room, live room, after class, replay ----------
  function wait() {
    const [tn, tp] = T[DEMO.tc]; const left = DEMO.at - Date.now();
    return `<div class="full wait">
      <button class="x" data-close aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="breath">${octo("breathe")}<div class="cue" data-cue>Breathe in</div><p class="sub">Settle in. Follow the octopus: in as it grows, out as it softens.</p></div>
      <p class="starts">${left > 0 ? `Class starts in <b class="count" data-count>${mmss(left)}</b>` : "<b>Your teacher is live</b>"}</p>
      <section class="card row"><img class="av lg" src="${tp}" alt=""><div><b>${DEMO.t}</b><p class="sub">${tn} · ${DEMO.len} min · ${DEMO.lvl}</p></div></section>
      <section class="card"><b>Today's focus</b><p class="sub" style="margin-top:4px">Grounding through the feet and a long, easy breath. Gentle, steady, no rush.</p>
        <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:12px"><span class="pill soft">Mat</span><span class="pill soft">Block or books</span><span class="pill soft">Strap or scarf</span><span class="pill soft">Water</span></div></section>
      <section class="card" style="padding:6px 18px">
        <div class="check"><span><b>Camera</b><div class="sub">Off by default. If on, only your teacher sees you.</div></span><button class="tog ${S.cam ? "on" : ""}" data-cam aria-label="Camera"></button></div>
        <div class="check"><span><b>Microphone</b><div class="sub">Everyone is muted. Use raise hand to ask.</div></span><button class="tog" disabled aria-label="Microphone (muted)"></button></div>
      </section>
      <button class="btn" data-layer="room">Enter class</button>
      <p class="proto">Demo: the class is open now</p>
    </div>`;
  }
  function room() {
    const [tn, tp] = T[DEMO.tc];
    return `<div class="full room">
      <div class="stage"><img src="${tp}" alt="${tn} teaching">
        <button class="x" data-leave aria-label="Leave">${ic("x", 24, 2)}</button>
        <div class="top"><span class="pill clay"><span class="dot"></span>Live</span><span data-elapsed>0:00</span><span class="row" style="gap:6px">${ic("users", 18)}18</span></div>
        ${S.hand ? '<div class="hand">✋ Your hand is raised</div>' : ""}
        <div class="name"><b>${tn}</b><span>${DEMO.t}</span></div>
        <div class="self ${S.cam ? "cam" : ""}">${S.cam ? '<video autoplay playsinline muted data-self></video>' : "Camera off<br>only you see this"}</div>
        ${S.chat ? `<div class="chat"><div class="grab"></div><b>Class chat</b>
          <p class="msg"><b>${tn.split(" ").pop()}:</b> Welcome everyone. Find a comfortable seat.</p>
          <p class="msg"><b>Anna:</b> Good evening from Berlin 🙏</p>
          <p class="msg"><b>Mark:</b> Morning from Toronto!</p>
          <button class="btn sage" style="height:46px;font-size:15px" data-chat>Close chat</button></div>` : ""}
      </div>
      <div class="ctrls">
        <button class="ctl" disabled aria-label="Muted">${ic("mic", 24)}<small>Muted</small></button>
        <button class="ctl ${S.cam ? "on" : ""}" data-cam aria-label="Camera">${ic("cam", 24)}<small>Camera</small></button>
        <button class="ctl ${S.hand ? "on" : ""}" data-hand aria-label="Raise hand">${ic("hand", 24)}<small>Hand</small></button>
        <button class="ctl ${S.chat ? "on" : ""}" data-chat aria-label="Chat">${ic("chat", 24)}<small>Chat</small></button>
        <button class="ctl leave" data-leave aria-label="Leave class">${ic("phone", 24)}<small>Leave</small></button>
      </div>
    </div>`;
  }
  function done() {
    return `<div class="full done">
      <div style="display:grid;gap:14px">${octo("arc bob")}<h2>Beautiful practice, ${ME.name}</h2><span class="pill clay" style="justify-self:center">${S.streak}-day streak 🔥</span></div>
      <div style="display:grid;gap:12px"><b>How did it feel?</b><div class="feel">${["Calm", "Good", "Tough"].map((f) => `<button class="chip ${S.feel === f ? "on" : ""}" data-feel="${f}">${f}</button>`).join("")}</div>
      <p class="sub">The replay is in Replays for 7 days.</p></div>
      <button class="btn sage" data-close>Done</button>
    </div>`;
  }
  function player() {
    const r = REPLAYS[S.replay]; const [tn, tp] = T[r.tc];
    return `<div class="full player"><button class="x" data-close aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="vid"><img src="${tp}" alt=""><div class="pl"><span>${ic("play", 30, 2)}</span></div></div>
      <div class="info"><b style="font-size:20px">${r.t}</b><p class="sub">${tn} · recorded live ${r.ago === 1 ? "yesterday" : `${r.ago} days ago`}</p><div class="meter"><i style="width:22%"></i></div><p class="sub">Available for ${r.left} more days</p></div></div>`;
  }

  // ---------- welcome ----------
  function welcome() {
    const box = S.step === "start" ? `<button class="btn" data-step="email">Sign in</button><p class="note">New here? Book your first class free on yogenza.com.</p><p class="proto">Design prototype · sample data</p>`
      : S.step === "email" ? `<label class="lbl">Your email<input class="inp" type="email" value="${ME.email}" autocomplete="email"></label><button class="btn" data-step="code">Email me a code</button>`
      : `<p>We sent a 6-digit code to <b>${ME.email}</b>.</p><input class="inp code" inputmode="numeric" maxlength="6" placeholder="······" aria-label="Code"><button class="btn" data-step="in">Sign in</button><p class="note">Prototype: any code works.</p>`;
    return `<div class="welcome"><div class="wt"><div class="logo" role="img" aria-label="Yogenza: Authentic Yoga for New Generation"></div><p>Live yoga classes with the teachers of Hariom Yoga Vidya School, Rishikesh.</p></div><div class="wb">${box}</div></div>`;
  }

  // ---------- render ----------
  const TITLE = { today: "Today", schedule: "Schedule", replays: "Replays", progress: "Progress", me: "Me" };
  const BARICON = { today: ["bell", "Reminders are on for your booked classes"], schedule: ["cal", "Adds booked classes to your calendar"], replays: null, progress: null, me: null };
  let stream = null;
  function render() {
    const app = $("#app");
    if (!S.signedIn) { app.innerHTML = welcome(); return; }
    const bi = BARICON[S.tab];
    app.innerHTML = `
      <header class="bar"><h1>${TITLE[S.tab]}</h1>${bi ? `<button class="ib" data-toast="${bi[1]}" aria-label="${bi[0]}">${ic(bi[0], 24)}${S.tab === "today" ? '<span class="pip"></span>' : ""}</button>` : ""}</header>
      <main id="main"><div class="screen">${{ today, schedule, replays, progress, me }[S.tab]()}</div></main>
      <nav class="tabs">${TABS.map(([k, l, i]) => `<button class="tab ${k === "today" ? "center" : ""} ${S.tab === k ? "on" : ""}" data-tab="${k}"><span class="pi">${i ? ic(i, 24) : octo()}</span><span>${l}</span></button>`).join("")}</nav>
      ${S.layer ? { wait, room, done, player }[S.layer]() : ""}`;
    if (S.layer === "room" && S.cam) attachCam();
  }
  async function attachCam() {
    const v = document.querySelector("[data-self]"); if (!v) return;
    try { if (!stream) stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }); v.srcObject = stream; }
    catch { S.cam = false; toast("Camera not available: allow it in Settings"); render(); }
  }
  function stopCam() { if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; } }
  let wake = null;
  async function keepAwake(on) { try { if (on && "wakeLock" in navigator) wake = await navigator.wakeLock.request("screen"); else if (wake) { await wake.release(); wake = null; } } catch {} }

  // live tickers: countdowns, breathing cue, elapsed time
  setInterval(() => {
    const left = DEMO.at - Date.now();
    document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = mmss(left)));
    const el = document.querySelector("[data-elapsed]"); if (el && S.joinedAt) el.textContent = mmss(Date.now() - S.joinedAt);
    const cue = document.querySelector("[data-cue]"); if (cue) cue.textContent = (Math.floor(((performance.now() - cueStart) / 4000)) % 2) ? "Breathe out" : "Breathe in";
  }, 250);
  let cueStart = 0;

  let toastT;
  function toast(msg) {
    let t = document.querySelector(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 2200);
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("button"); if (!el || el.disabled) return;
    const d = el.dataset;
    if (d.step) { if (d.step === "in") { S.signedIn = true; try { localStorage.setItem("yz-in", "1"); } catch {} } else S.step = d.step; }
    else if (d.tab) { S.tab = d.tab; S.layer = null; const m = $("#main"); if (m) m.scrollTop = 0; }
    else if (d.layer) {
      S.layer = d.layer;
      if (d.layer === "wait") cueStart = performance.now();
      if (d.layer === "room") { S.joinedAt = Date.now(); S.hand = false; S.chat = false; keepAwake(true); }
    }
    else if ("leave" in d) { stopCam(); S.cam = false; keepAwake(false); S.layer = "done"; S.streak = 15; S.feel = null; }
    else if ("close" in d) { S.layer = null; }
    else if ("cam" in d) { S.cam = !S.cam; if (!S.cam) stopCam(); }
    else if ("hand" in d) { S.hand = !S.hand; if (S.hand) toast("Your teacher can see your raised hand"); }
    else if ("chat" in d) { S.chat = !S.chat; }
    else if (d.feel) { S.feel = d.feel; }
    else if (d.book) { const k = d.book; if (S.booked.has(k)) { S.booked.delete(k); toast("Booking cancelled"); } else { S.booked.add(k); toast("Booked. We'll remind you 15 min before"); } }
    else if (d.day) { S.day = Number(d.day); }
    else if (d.style) { S.style = d.style; }
    else if (d.replay) { S.replay = Number(d.replay); S.layer = "player"; }
    else if ("signout" in d) { S.signedIn = false; S.step = "start"; S.tab = "today"; try { localStorage.removeItem("yz-in"); } catch {} }
    else if (d.toast) { toast(d.toast); return; }
    else return;
    const m = $("#main"); const y = m ? m.scrollTop : 0;
    render();
    const m2 = $("#main"); if (m2 && !d.tab) m2.scrollTop = y;
  });

  render();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

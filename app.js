/* Yogenza (by Hariom Yoga Vidya School): design prototype (sample data, nothing is saved).
   Same design language as the Hariom Student App. Tabs: Courses | Live | HOME | Progress | Me. */
(() => {
  const $ = (s) => document.querySelector(s);
  const P = {
    home: "M4 10.5 12 4l8 6.5V20H4z M10 20v-5h4v5",
    lotus: "M12 4.5c2.8 3.6 2.8 7.8 0 11-2.8-3.2-2.8-7.4 0-11z M12 15.5c-2.3-2.8-5-4.6-7.5-5 .5 3.2 3.2 5 7.5 5z M12 15.5c2.3-2.8 5-4.6 7.5-5-.5 3.2-3.2 5-7.5 5z M3.5 19h17",
    courses: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z M4 21.5V5.5 M9 8h7 M9 12h5",
    live: "M3 7.5A2.5 2.5 0 0 1 5.5 5h9A2.5 2.5 0 0 1 17 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 16.5z M17 10l4-2.5v9L17 14",
    progress: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
    me: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5",
    play: "M8 5.5v13l11-6.5z",
    chev: "M9 6l6 6-6 6",
    back: "M15 5l-7 7 7 7",
    check: "M5 12.5l4.5 4.5L19 7.5",
    lock: "M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z",
    help: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.7v.4 M12 17h.01",
    bell: "M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9 M10 20a2 2 0 0 0 4 0",
    card: "M5.5 5.5h13A2.5 2.5 0 0 1 21 8v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16V8a2.5 2.5 0 0 1 2.5-2.5z M3 10h18",
    award: "M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12z M8.5 14L7 21l5-3 5 3-1.5-7",
    chat: "M4 5h16v11H9l-5 4z",
    mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
    cam: "M3 7.5A2.5 2.5 0 0 1 5.5 5h9A2.5 2.5 0 0 1 17 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 16.5z M17 10l4-2.5v9L17 14",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    out: "M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h9",
    globe: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
    clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 7v5l3 2",
    x: "M6 6l12 12 M18 6L6 18",
  };
  const ic = (n, s = 22, w = 1.5) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const lotus = (cls) => `<svg class="lotus ${cls || ""}" viewBox="0 0 100 100" fill="none" stroke="#C59B43" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M50 14 C63 32 63 52 50 68 C37 52 37 32 50 14Z"/><path d="M50 68 C42 54 30 44 17 41 C18 57 31 67 50 68Z"/><path d="M50 68 C58 54 70 44 83 41 C82 57 69 67 50 68Z"/><path d="M50 68 C36 64 20 61 5 62 C13 74 31 77 50 68Z"/><path d="M50 68 C64 64 80 61 95 62 C87 74 69 77 50 68Z"/><path d="M22 82 H78 M32 89 H68"/></svg>`;

  // --- sample data -------------------------------------------------------------
  const ME = { name: "Elena", full: "Elena Rossi", email: "elena@example.com" };
  const COURSES = [
    {
      id: "ytt200", title: "200 Hour Online YTTC", kind: "Teacher training", pct: 42, hours: "200 hours",
      resume: { module: "Module 4 · Anatomy of Breath", lesson: "4.3 Breath and the nervous system", min: 18 },
      modules: [
        { t: "Foundations of Hatha Yoga", done: 6, n: 6 },
        { t: "Asana Lab I: standing poses", done: 8, n: 8 },
        { t: "Yoga Philosophy: the Sutras", done: 5, n: 5 },
        { t: "Anatomy of Breath", done: 2, n: 5, open: true, lessons: [["4.1 The diaphragm", 1, 14], ["4.2 Rib cage and breathing patterns", 1, 16], ["4.3 Breath and the nervous system", 2, 18], ["4.4 Practice: Nadi Shodhana", 0, 22], ["4.5 Module review", 0, 9]] },
        { t: "Pranayama practice", done: 0, n: 6 },
        { t: "Teaching methodology", done: 0, n: 7 },
        { t: "Alignment and adjustment", done: 0, n: 6 },
        { t: "Final assessment", done: 0, n: 2 },
      ],
    },
    { id: "pranayama", title: "Pranayama (2 weeks)", kind: "Short course", pct: 100, hours: "2 weeks", certificate: true, modules: [{ t: "Breath foundations", done: 4, n: 4 }, { t: "Daily practice", done: 6, n: 6 }] },
  ];
  const EXPLORE = [
    { title: "Traditional Hatha Yoga (2 weeks)", kind: "Short course" },
    { title: "Yoga Philosophy (2 weeks)", kind: "Short course" },
    { title: "Meditation (2 weeks)", kind: "Short course" },
  ];
  // Live timetable, IST (sample).
  const LIVE = [
    { h: 6.5, t: "Traditional Hatha Yoga", len: 75, days: [1, 2, 3, 4, 5, 6] },
    { h: 8, t: "Pranayama", len: 45, days: [1, 2, 3, 4, 5, 6] },
    { h: 18, t: "Yin Yoga & Meditation", len: 60, days: [1, 2, 3, 4, 5] },
    { h: 19.5, t: "Yoga Philosophy Q&A", len: 60, days: [3] },
  ];

  // --- time helpers ------------------------------------------------------------
  const IST = 5.5 * 3600e3;
  const istNow = () => new Date(Date.now() + IST);
  const fmtH = (h) => { const H = Math.floor(h), m = Math.round((h - H) * 60); return `${((H + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`; };
  const localOf = (dayOffset, h) => { const n = istNow(); const d = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + dayOffset) + h * 3600e3 - IST; return new Date(d); };
  const localStr = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  function nextLive() {
    const n = istNow(); const nowH = n.getUTCHours() + n.getUTCMinutes() / 60;
    for (let off = 0; off < 8; off++) {
      const dow = (n.getUTCDay() + off) % 7;
      const slots = LIVE.filter((s) => s.days.includes(dow)).sort((a, b) => a.h - b.h);
      for (const s of slots) {
        if (off > 0 || s.h + s.len / 60 > nowH) {
          const startsIn = (off * 24 + s.h - nowH) * 60;
          return { ...s, off, startsIn, liveNow: off === 0 && s.h <= nowH };
        }
      }
    }
    return null;
  }
  const inWords = (min) => (min < 60 ? `in ${Math.max(1, Math.round(min))} min` : min < 24 * 60 ? `in ${Math.floor(min / 60)} h ${Math.round(min % 60)} min` : `in ${Math.round(min / 1440)} days`);

  // --- state ---------------------------------------------------------------------
  const S = { signedIn: false, step: "start", tab: "home", sub: null, day: 0 };
  const TABS = [["courses", "Courses", "courses"], ["live", "Live", "live"], ["home", "Home", "lotus"], ["progress", "Progress", "progress"], ["me", "Me", "me"]];
  const TITLE = { home: "Home", courses: "Courses", live: "Live classes", progress: "Progress", me: "Me" };

  // --- screens -----------------------------------------------------------------------
  function home() {
    const c = COURSES[0]; const nl = nextLive();
    return `
    <section class="hero full">${lotus()}<h2 class="lt">Namaste, ${ME.name}</h2><p class="lead">Continue your sadhana.</p></section>
    <section class="card full">
      <div class="thumb">${lotus()}<button class="play" data-go="lesson" aria-label="Resume lesson">${ic("play", 26, 2)}</button><span class="tag">${c.resume.min} min · next lesson</span></div>
      <span class="cap">Continue learning</span>
      <h3 class="h3">${c.title}</h3>
      <p class="sub">${c.resume.module}<br>${c.resume.lesson}</p>
      <div class="row" style="margin:14px 0 16px"><div class="meter" style="flex:1"><i style="width:${c.pct}%"></i></div><span class="pct">${c.pct}%</span></div>
      <button class="btn" data-go="lesson">${ic("play", 20, 2)}Resume lesson</button>
    </section>
    ${nl ? `<section class="live full">${lotus()}
      <span class="cap">${nl.liveNow ? '<span class="dot"></span>Live now' : `Next live class · ${inWords(nl.startsIn)}`}</span>
      <div class="cls">${nl.t}</div>
      <span class="cap" style="text-transform:none;letter-spacing:0">${nl.off === 0 ? "Today" : nl.off === 1 ? "Tomorrow" : "Soon"}, ${fmtH(nl.h)} IST · ${localStr(localOf(nl.off, nl.h))} your time · ${nl.len} min</span>
      <button class="btn" style="margin-top:8px" data-go="room" ${nl.liveNow || nl.startsIn <= 10 ? "" : "disabled"}>${ic("live", 20, 2)}${nl.liveNow || nl.startsIn <= 10 ? "Join class" : "Join opens 10 min before"}</button>
    </section>` : ""}
    <section class="full"><p class="sec">Your courses</p><div class="group" style="margin-top:12px">${COURSES.map((x) => `
      <button class="item" data-course="${x.id}"><span class="di">${ic(x.certificate ? "award" : "courses")}</span><span><div class="t">${x.title}</div><div class="s">${x.kind} · ${x.pct === 100 ? "Completed" : `${x.pct}% done`}</div></span><span class="pct">${x.pct}%</span></button>`).join("")}</div></section>`;
  }

  function courses() {
    return `
    <div class="full"><h2 class="lt">Courses</h2><p class="lead">Recorded, at your own pace</p></div>
    <section class="full"><p class="sec">My courses</p><div class="group" style="margin-top:12px">${COURSES.map((x) => `
      <button class="item" data-course="${x.id}"><span class="di">${ic(x.certificate ? "award" : "courses")}</span><span><div class="t">${x.title}</div><div class="s">${x.kind} · ${x.hours}</div><div class="meter" style="margin-top:8px"><i style="width:${x.pct}%"></i></div></span><span class="pct">${x.pct}%</span></button>`).join("")}</div></section>
    <section class="full"><p class="sec">Explore more</p><div class="group" style="margin-top:12px">${EXPLORE.map((x) => `
      <button class="item" data-toast="Opens the course page"><span class="di">${ic("lotus")}</span><span><div class="t">${x.title}</div><div class="s">${x.kind} · recorded with a Hariom teacher</div></span><span class="chev">${ic("chev", 20)}</span></button>`).join("")}</div></section>`;
  }

  function course(id) {
    const c = COURSES.find((x) => x.id === id);
    return `
    <div class="full"><span class="cap" style="color:var(--gold)">${c.kind}</span><h2 class="lt" style="font-size:2rem">${c.title}</h2></div>
    <section class="card full">${lotus("mark")}
      <div class="row"><div class="meter" style="flex:1"><i style="width:${c.pct}%"></i></div><span class="pct">${c.pct}%</span></div>
      <p class="sub" style="margin-top:8px">${c.modules.reduce((a, m) => a + m.done, 0)} of ${c.modules.reduce((a, m) => a + m.n, 0)} lessons done</p>
      ${c.certificate ? `<button class="btn" style="margin-top:14px" data-toast="Opens your certificate">${ic("award", 20, 2)}View certificate</button>` : `<button class="btn" style="margin-top:14px" data-go="lesson">${ic("play", 20, 2)}Resume: ${c.resume.lesson.split(" ").slice(0, 4).join(" ")}…</button>`}
    </section>
    <section class="full"><p class="sec">Modules</p><div class="group" style="margin-top:12px">${c.modules.map((m, i) => `
      <div>
        <div class="item" style="cursor:default"><span class="di" style="${m.done === m.n ? "background:#E5F4EC;color:#1D7A4C" : ""}">${m.done === m.n ? ic("check", 20, 2) : `<b style="font-family:var(--display)">${i + 1}</b>`}</span><span><div class="t">${m.t}</div><div class="s">${m.done} of ${m.n} lessons</div></span>${m.done === m.n ? '<span class="chip ok">Done</span>' : m.open ? '<span class="chip gold">Now</span>' : '<span class="chip">' + (m.n - m.done) + " left</span>"}</div>
        ${m.lessons ? m.lessons.map(([t, st, min]) => `
          <button class="item" style="padding-left:28px;min-height:56px" data-go="lesson"><span class="chev" style="justify-self:center;color:${st === 1 ? "#1D7A4C" : st === 2 ? "#9A7A2E" : "#6E5A70"}">${ic(st === 1 ? "check" : "play", 18, 2)}</span><span><div class="t" style="font-weight:${st === 2 ? 700 : 400}">${t}</div><div class="s">${min} min${st === 2 ? " · continue" : ""}</div></span><span></span></button>`).join("") : ""}
      </div>`).join("")}</div></section>`;
  }

  function lesson() {
    const c = COURSES[0];
    return `
    <section class="player full">${lotus()}<button class="back" data-back aria-label="Back">${ic("back", 22, 2)}</button><button class="play" aria-label="Play">${ic("play", 30, 2)}</button>
      <div class="scrub"><div class="meter"><i style="width:35%"></i></div><div style="display:flex;justify-content:space-between"><span>6:18</span><span>18:00</span></div></div></section>
    <div class="full"><span class="cap" style="color:var(--gold)">${c.resume.module}</span><h2 class="lt" style="font-size:1.75rem">${c.resume.lesson}</h2></div>
    <section class="card full"><h3 class="h4">In this lesson</h3><p class="sub" style="margin-top:6px">How slow, steady breathing settles the nervous system, and how to feel it in your own practice. Keep a mat and a cushion close: the last six minutes are practice.</p><hr><div class="row"><button class="btn ghost">Mark complete</button><button class="btn">Next lesson ${ic("chev", 18, 2)}</button></div></section>`;
  }

  function live() {
    const n = istNow(); const days = [...Array(7)].map((_, i) => { const d = new Date(n.getTime() + i * 864e5); return { i, dow: d.getUTCDay(), date: d.getUTCDate(), name: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()] }; });
    const d = days[S.day]; const slots = LIVE.filter((s) => s.days.includes(d.dow)).sort((a, b) => a.h - b.h);
    const nowH = n.getUTCHours() + n.getUTCMinutes() / 60;
    return `
    <div class="full"><h2 class="lt">Live classes</h2><p class="lead">With a Hariom teacher, in real time</p></div>
    <div class="days full">${days.map((x) => `<button class="day ${x.i === S.day ? "on" : ""}" data-day="${x.i}">${x.name}<b>${x.date}</b></button>`).join("")}</div>
    <section class="group full">${slots.length ? slots.map((s) => {
      const isNow = S.day === 0 && s.h <= nowH && nowH < s.h + s.len / 60; const past = S.day === 0 && nowH >= s.h + s.len / 60;
      return `<div class="slot" style="${past ? "opacity:.45" : ""}"><span class="tm">${fmtH(s.h)}<small>${localStr(localOf(S.day, s.h))} yours</small></span><span><b>${s.t}</b><div class="sub" style="font-size:.8125rem">${s.len} min · live on video</div></span>${isNow ? `<button class="btn small" data-go="room">Join</button>` : past ? '<span class="chip">Ended</span>' : `<button class="btn small ghost" data-toast="We will remind you 10 minutes before">Remind me</button>`}</div>`;
    }).join("") : `<div class="slot"><span></span><span class="sub">No live classes this day. Rest is part of the practice.</span><span></span></div>`}</section>
    <p class="sub full" style="color:var(--beige);font-size:.8125rem">Times are India time (IST), with yours below. Sample timetable for the design.</p>`;
  }

  function room() {
    const nl = nextLive() || LIVE[0];
    return `
    <div class="full row" style="justify-content:space-between"><span class="cap" style="color:var(--beige)"><span class="dot"></span>Live · ${nl.t}</span><span class="cap" style="color:var(--beige)">12 joined</span></div>
    <div class="room full"><div class="tile big"><span class="av">${lotus()}</span>Hariom teacher</div><div class="tile"><span class="av">E</span>You</div><div class="tile"><span class="av">A</span>Anna</div></div>
    <div class="controls full"><button class="ctl" aria-label="Microphone">${ic("mic", 24)}</button><button class="ctl" aria-label="Camera">${ic("cam", 24)}</button><button class="ctl" aria-label="Chat">${ic("chat", 24)}</button><button class="ctl leave" data-back aria-label="Leave">${ic("phone", 24)}</button></div>`;
  }

  function progress() {
    const r = 60, c = 2 * Math.PI * r, pct = 58;
    return `
    <div class="full"><h2 class="lt">Progress</h2><p class="lead">Every practice counts</p></div>
    <section class="card full">${lotus("mark")}<div class="row" style="gap:20px"><div class="ring"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="${r}" fill="none" stroke="rgba(197,155,67,.2)" stroke-width="10"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="#C59B43" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c * pct) / 100} ${c}"/></svg><b>${pct}%<small>Overall</small></b></div><div><h3 class="h4">You are over halfway</h3><p class="sub" style="margin-top:4px">Across your courses. Keep a steady rhythm: a lesson a day finishes the training in about six weeks.</p></div></div></section>
    <div class="stats full"><div class="stat"><b>23.5</b><span>Hours</span></div><div class="stat"><b>31</b><span>Lessons</span></div><div class="stat"><b>9</b><span>Live classes</span></div></div>
    <section class="full"><p class="sec">By course</p><div class="group" style="margin-top:12px">${COURSES.map((x) => `<div class="item" style="cursor:default"><span class="di">${ic(x.certificate ? "award" : "courses")}</span><span><div class="t">${x.title}</div><div class="meter" style="margin-top:8px"><i style="width:${x.pct}%"></i></div></span><span class="pct">${x.pct}%</span></div>`).join("")}</div></section>
    <section class="card full"><span class="cap">Certificate ready</span><h3 class="h3" style="margin-top:4px">Pranayama (2 weeks)</h3><p class="sub">Completed. Your certificate is ready to view.</p><button class="btn" style="margin-top:14px" data-toast="Opens your certificate">${ic("award", 20, 2)}View certificate</button></section>`;
  }

  function me() {
    const row = (icn, t, s, attr) => `<button class="item" ${attr}><span class="di">${ic(icn)}</span><span><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">${ic("chev", 20)}</span></button>`;
    return `
    <section class="card full"><div class="row"><span class="di" style="width:72px;height:72px;border-radius:50%;border:2px solid var(--gold);background:#F7F1F6;font-family:var(--display);font-size:1.8rem;color:var(--card-ink)">E</span><div><h3 class="h3">${ME.full}</h3><p class="sub">${ME.email}</p></div></div></section>
    <section class="full"><p class="sec">Account</p><div class="group" style="margin-top:12px">
      ${row("card", "Purchases and receipts", "2 courses", 'data-toast="Opens your receipts"')}
      ${row("award", "Certificates", "1 ready", 'data-toast="Opens your certificates"')}
      ${row("bell", "Reminders", "10 min before live classes", 'data-toast="Reminder settings"')}
    </div></section>
    <section class="full"><p class="sec">Hariom Yoga Vidya School</p><div class="group" style="margin-top:12px">
      ${row("chat", "Help from the Yogenza team", "WhatsApp, in English", 'data-toast="Opens WhatsApp"')}
      ${row("globe", "Come to Rishikesh", "Teacher trainings and retreats at the school", 'data-toast="Opens hariomyogavidyaschool.com"')}
    </div></section>
    <p class="full" style="margin:0;text-align:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)">Design prototype · sample data</p>
    <button class="btn ghost full" data-signout style="color:#FFB3AC;border-color:rgba(255,143,134,.5)">${ic("out", 20, 2)}Sign out</button>`;
  }

  // --- welcome / sign in -------------------------------------------------------------
  function welcome() {
    const box = S.step === "start" ? `<button class="btn" data-step="email">Sign in</button><p style="margin:0;text-align:center;font-size:13px;color:var(--beige)">New here? Your account is made when you buy a course.</p><p style="margin:0;text-align:center;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)">Design prototype · sample data</p>`
      : S.step === "email" ? `<label style="display:grid;gap:6px;font-weight:700;font-size:14px">Your email<input class="inp" type="email" value="${ME.email}" autocomplete="email"></label><button class="btn" data-step="code">Email me a code</button>`
      : `<p style="margin:0">We sent a 6-digit code to <b>${ME.email}</b>.</p><input class="inp code" inputmode="numeric" maxlength="6" placeholder="······" aria-label="Code"><button class="btn" data-step="in">Sign in</button><p style="margin:0;text-align:center;font-size:13px;color:var(--beige)">Prototype: any code works.</p>`;
    return `<div class="welcome">${lotus()}<div class="wt"><img class="logo" src="logo-gold.png" alt="Yogenza: authentic yoga for the new generation"><p>Recorded courses and live classes with the teachers of Hariom Yoga Vidya School, Rishikesh.</p></div><div class="wb">${box}</div></div>`;
  }

  // --- render ------------------------------------------------------------------------
  function render() {
    const app = $("#app");
    if (!S.signedIn) { app.innerHTML = welcome() + proto(); return; }
    const sub = S.sub;
    const body = sub === "lesson" ? lesson() : sub === "room" ? room() : sub && sub.startsWith("course:") ? course(sub.slice(7)) : { home, courses, live, progress, me }[S.tab]();
    const title = sub === "lesson" ? "Lesson" : sub === "room" ? "Live class" : sub ? "Course" : TITLE[S.tab];
    const hideBar = sub === "lesson";
    app.innerHTML = `
      ${hideBar ? "" : `<header class="bar solid-on-scroll">${sub ? `<button class="ib" data-back aria-label="Back">${ic("back", 24, 2)}</button>` : `<span class="brandname">Yogenza<small>by Hariom</small></span>`}<h1>${title}</h1><button class="ib end" data-toast="Help: WhatsApp the team" aria-label="Help">${ic("help", 24)}</button></header>`}
      <main id="main"><div class="screen">${body}</div></main>
      ${sub === "room" ? "" : `<nav class="tabs">${TABS.map(([k, l, i]) => `<button class="tab ${k === "home" ? "center" : ""} ${S.tab === k && !sub ? "on" : ""}" data-tab="${k}"><span class="pi">${ic(i, k === "home" ? 28 : 24)}</span><span>${l}</span></button>`).join("")}</nav>`}
      ${proto()}`;
    const m = $("#main"); const bar = $(".bar");
    if (m && bar) m.addEventListener("scroll", () => bar.classList.toggle("solid", m.scrollTop > 24), { passive: true });
  }
  const proto = () => "";
  let toastT;
  function toast(msg) {
    let t = $(".toastx"); if (!t) { t = document.createElement("div"); t.className = "toastx"; t.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));background:#FBF8F3;color:#2A162B;padding:12px 18px;border-radius:8px;font-weight:700;font-size:14px;z-index:70;box-shadow:0 4px 12px rgba(0,0,0,.3);max-width:calc(100% - 32px)"; document.body.appendChild(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 2200);
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-tab],[data-go],[data-back],[data-course],[data-step],[data-day],[data-toast],[data-signout]");
    if (!el || el.disabled) return;
    if (el.dataset.step) { if (el.dataset.step === "in") { S.signedIn = true; S.tab = "home"; } else S.step = el.dataset.step; }
    else if (el.dataset.tab) { S.tab = el.dataset.tab; S.sub = null; }
    else if (el.dataset.go) { if (el.dataset.go === "lesson") S.prev = S.sub && S.sub.startsWith("course:") ? S.sub : null; S.sub = el.dataset.go; }
    else if (el.dataset.course) S.sub = "course:" + el.dataset.course;
    else if (el.hasAttribute("data-back")) S.sub = S.sub === "lesson" && S.prev ? S.prev : null;
    else if (el.dataset.day) S.day = Number(el.dataset.day);
    else if (el.hasAttribute("data-signout")) { S.signedIn = false; S.step = "start"; S.sub = null; }
    else if (el.dataset.toast) { toast(el.dataset.toast); return; }
    render();
    const m = $("#main"); if (m) m.scrollTop = 0;
  });
  render();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

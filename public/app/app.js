/* Yogenza app prototype (by Hariom Yoga Vidya School). SAMPLE DATA ONLY.
   Three kinds of user, each with their own app:
     student  Schedule | Replays | TODAY | Progress | Me
     teacher  Home | Classes | Reviews | Profile      (joins only through ?join=teacher, never from the login screen)
     admin    Overview | Teachers | Reports | Team    (accounts are created by the owner, never self-registered)
   Everything is kept in this browser (localStorage) so the flows can be tried end to end on one phone:
   a teacher applies, the admin approves, a student reviews or reports, the ranking moves.
   The real build must enforce every role on the server; nothing here is security. */
(() => {
  const $ = (s) => document.querySelector(s);
  const P = {
    cal: "M5 5.5h14A1.5 1.5 0 0 1 20.5 7v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5z M3.5 10h17 M8 3.5v4 M16 3.5v4",
    replay: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z M10 9v6l5-3z",
    progress: "M5 20V11 M12 20V4 M19 20v-6",
    me: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5",
    home: "M4 10.5 12 4l8 6.5V20H4z M10 20v-5h4v5",
    star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z",
    flag: "M5 21V4 M5 4h11l-2 4 2 4H5",
    shield: "M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z M8.5 12l2.5 2.5 4.5-5",
    inbox: "M4 13l2.5-8h11L20 13v6H4z M4 13h5l1 2h4l1-2h5",
    team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 15.3c1.7.7 3 2.2 3.5 4.7",
    play: "M8 5.5v13l11-6.5z",
    chev: "M9 6l6 6-6 6",
    back: "M15 5l-7 7 7 7",
    x: "M6 6l12 12 M18 6L6 18",
    check: "M5 12.5l4.5 4.5L19 7.5",
    plus: "M12 5v14 M5 12h14",
    bell: "M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9 M10 20a2 2 0 0 0 4 0",
    clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 7v5l3 2",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 15.3c1.7.7 3 2.2 3.5 4.7",
    mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3 M4 4l16 16",
    micon: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3",
    cam: "M3 7.5A2.5 2.5 0 0 1 5.5 5h9A2.5 2.5 0 0 1 17 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 16.5z M17 10l4-2.5v9L17 14",
    hand: "M8 13V5.5a1.5 1.5 0 0 1 3 0V11 M11 10V4.5a1.5 1.5 0 0 1 3 0V11 M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7c-2.5 0-4-1.2-5.3-3L3 15.2a1.5 1.5 0 0 1 2.4-1.8L8 16",
    chat: "M4 5h16v11H9l-5 4z",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    globe: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
    help: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2.9-1.2 1.7v.4 M12 17h.01",
    wallet: "M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11 M16 13.5h.01",
    out: "M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h9",
    leaf: "M5 19c0-8 5-13 14-14 0 9-5 14-13 14z M5 19l8-8",
    file: "M6 3h8l4 4v14H6z M14 3v4h4",
    upload: "M12 16V4 M7 9l5-5 5 5 M5 20h14",
    trash: "M5 7h14 M10 11v6 M14 11v6 M7 7l1 13h8l1-13 M9 7V4h6v3",
    pause: "M8 5v14 M16 5v14",
    vol: "M4 9.5h3.5L12 5.5v13l-4.5-4H4z M15.5 9a4 4 0 0 1 0 6 M18 6.5a7.5 7.5 0 0 1 0 11",
    mute: "M4 9.5h3.5L12 5.5v13l-4.5-4H4z M16 9.5l5 5 M21 9.5l-5 5",
    fs: "M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5",
    fsx: "M9 4v5H4 M20 9h-5V4 M15 20v-5h5 M4 15h5v5",
    rew: "M4 12a8 8 0 1 0 2.4-5.7 M4 4v4h4",
    fwd: "M20 12a8 8 0 1 1-2.4-5.7 M20 4v4h-4",
    gauge: "M12 20a8 8 0 1 1 8-8 M12 12l4-3",
    eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    book: "M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z",
    lock: "M6.5 11h11v9h-11z M8.5 11V8a3.5 3.5 0 0 1 7 0v3",
    award: "M12 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12z M8.5 14l-1.5 7 5-2.5 5 2.5-1.5-7",
    ticket: "M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z M14 6v12",
    captions: "M3.5 6.5A2 2 0 0 1 5.5 4.5h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z M7 10.5h5 M14.5 10.5H17 M7 14.5h3 M12.5 14.5H17",
    spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
    rank: "M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M7 6H4v1a3 3 0 0 0 3 3 M17 6h3v1a3 3 0 0 1-3 3",
  };
  const ic = (n, s = 22, w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const star = (on, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" class="${on ? "" : "off"}" fill="currentColor" aria-hidden="true"><path d="${P.star}"/></svg>`;
  const stars = (v, s = 14) => `<span class="stars" aria-label="${v.toFixed(1)} out of 5">${[1, 2, 3, 4, 5].map((i) => star(v >= i - 0.25, s)).join("")}</span>`;
  // Astha, the mascot (Gemini poses, owner 2026-12-05): img/astha/<pose>.webp. Motion: float, breathe, sway, pop.
  const astha = (pose, cls = "", st = "") => `<img class="astha ${cls}" src="img/astha/${pose}.webp" alt="" draggable="false"${st ? ` style="${st}"` : ""}>`;
  const octo = (cls = "", c = "", st = "") => `<span class="octo ${cls}" style="${c ? `--c:${c};` : ""}${st}" aria-hidden="true"></span>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ini = (n) => n.split(" ").filter((w) => !/^(yogi|yogini)$/i.test(w)).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const av = (t, cls = "", st = "") => t.photo ? `<img class="av ${cls}" src="${t.photo}" alt="" style="${st}">` : `<span class="av ini ${cls}" style="${st}">${ini(t.name)}</span>`;
  const short = (n) => { const p = n.trim().split(/\s+/); return p[0] + (p[1] ? " " + p[1][0] + "." : ""); };
  const day = 864e5;
  const fmtDate = (ts) => new Date(ts).toLocaleDateString([], { day: "numeric", month: "short" });
  const ago = (ts) => { const d = Math.round((Date.now() - ts) / day); return d <= 0 ? "Today" : d === 1 ? "Yesterday" : `${d} days ago`; };

  // ===================================================================== sample database
  const MASCOT = "Astha"; // owner, 2026-12-05 (spelling to confirm)
  const HELP_WA = "+91 92864 77047"; // the school's Samvad number
  const SUBJECTS = ["Hatha", "Ashtanga", "Yin", "Pranayama", "Meditation", "Philosophy"];
  const PW = "yoga1234";
  function seed() {
    const now = Date.now();
    const T = (id, name, photo, hariom, city, years, stats, classes, bio, extra = {}) => ({
      id, name, photo, hariom, city, years, stats, classes, bio, subjects: Object.keys(stats), status: "approved", boost: 0, suspended: false,
      langs: "English, Hindi", certs: [{ name: "200 Hour YTTC certificate.pdf", size: 412000, status: "verified" }, { name: "Yoga Alliance E-RYT.pdf", size: 230000, status: "verified" }], applied: now - 400 * day, ...extra,
    });
    const teachers = {
      lakhi: T("lakhi", "Yogi Lakhi Ram", "img/t/lakhi.webp", true, "Rishikesh, India", 15, { Hatha: [142, 4.92], Ashtanga: [38, 4.85] }, 410, "Traditional Hatha in the Rishikesh way: steady, precise, with the breath leading every posture.", { video: { name: "intro.mp4", dur: 74 } }),
      pramod: T("pramod", "Yogi Pramod Sahoo", "img/t/pramod.webp", true, "Rishikesh, India", 20, { Pranayama: [168, 4.95], Meditation: [97, 4.93], Philosophy: [60, 4.9] }, 520, "Founder and Head Teacher of Hariom Yoga Vidya School. Breath first, then everything else."),
      pooja: T("pooja", "Yogini Pooja", "img/t/pooja.webp", true, "Rishikesh, India", 9, { Yin: [121, 4.88], Meditation: [44, 4.8] }, 300, "Slow, quiet practice: Yin, Yoga Nidra and the art of resting well."),
      devendra: T("devendra", "Yogi Devendra", "img/t/devendra.webp", true, "Rishikesh, India", 11, { Ashtanga: [96, 4.84], Hatha: [40, 4.78] }, 260, "Ashtanga Vinyasa with clear counting and honest modifications for every body."),
      abhishek: T("abhishek", "Yogi Abhishek Negi", "img/t/abhishek.webp", true, "Rishikesh, India", 8, { Hatha: [70, 4.8], Ashtanga: [30, 4.75] }, 180, "Strong foundations for beginners: alignment you can feel, at your own pace."),
      barinder: T("barinder", "Barinder Pal Singh", "img/t/barinder.webp", true, "Rishikesh, India", 12, { Philosophy: [55, 4.9], Meditation: [20, 4.85] }, 120, "The Yoga Sutras and the Gita, made practical for modern life."),
      maya: T("maya", "Maya Fernandes", "", false, "Lisbon, Portugal", 7, { Yin: [64, 4.93], Meditation: [30, 4.9] }, 140, "Yin and meditation teacher trained in Rishikesh. Gentle evenings for European time zones.", { langs: "English, Portuguese", applied: now - 120 * day, video: { name: "maya-intro.mov", dur: 58 } }),
      arjun: T("arjun", "Arjun Mehta", "", false, "Bengaluru, India", 6, { Ashtanga: [48, 4.7], Hatha: [22, 4.6] }, 110, "Dynamic Ashtanga for early risers.", { applied: now - 90 * day }),
      sofia: T("sofia", "Sofia Lind", "", false, "Stockholm, Sweden", 5, { Meditation: [36, 4.86], Pranayama: [12, 4.7] }, 70, "Calm, guided meditation and breathwork for busy minds.", { langs: "English, Swedish", applied: now - 60 * day }),
      daniel: T("daniel", "Daniel Okoro", "", false, "Lagos, Nigeria", 4, { Hatha: [0, 0], Meditation: [0, 0] }, 0, "Hatha and meditation teacher. I trained in Rishikesh in 2022 and have taught online for two years, mostly to students in West Africa and the UK.", { status: "pending", langs: "English, Yoruba", applied: now - 1 * day, certs: [{ name: "200hr-YTTC-Rishikesh-2022.pdf", size: 518000, status: "review" }, { name: "First-aid-certificate.pdf", size: 190000, status: "review" }], video: "https://youtu.be/example" }),
      priya: T("priya", "Priya Nair", "", false, "Kochi, India", 3, { Yin: [0, 0], Pranayama: [0, 0] }, 0, "Yin and pranayama for stress and sleep.", { status: "pending", langs: "English, Malayalam", applied: now - 3 * day, certs: [{ name: "RYT-200.pdf", size: 350000, status: "review" }] }),
    };
    const c = (tid, type, note, ageDays, status, cls) => ({ id: "c" + Math.random().toString(36).slice(2, 8), tid, type, note, at: now - ageDays * day, status, cls, by: ["Anna K.", "Mark T.", "Lucía R.", "Tom W.", "Aiko S."][Math.floor(Math.random() * 5)] });
    const complaints = [
      c("arjun", "Poor connection", "Video froze four times, could not follow the sequence.", 0.2, "open", "Ashtanga Vinyasa Flow"),
      c("devendra", "Teacher late", "Class started 10 minutes late.", 1, "open", "Ashtanga Vinyasa Flow"),
      c("arjun", "Poor connection", "Sound kept cutting out.", 6, "upheld", "Ashtanga Vinyasa Flow"),
      c("arjun", "Poor connection", "Frozen video for most of the class.", 12, "upheld", "Hatha Basics"),
      c("arjun", "Teacher late", "Started 15 minutes late without notice.", 20, "upheld", "Ashtanga Vinyasa Flow"),
      c("arjun", "Audio problem", "Music louder than the teacher.", 30, "upheld", "Hatha Basics"),
      c("devendra", "Poor connection", "Some lag.", 15, "upheld", "Ashtanga Vinyasa Flow"),
      c("devendra", "Audio problem", "Mic was off for 5 minutes.", 40, "upheld", "Hatha Yoga"),
      c("lakhi", "Poor connection", "My internet, not the teacher's. Sorry!", 9, "dismissed", "Traditional Hatha Yoga"),
      c("lakhi", "Poor connection", "Short freeze at the start.", 25, "upheld", "Traditional Hatha Yoga"),
      c("pooja", "Audio problem", "Low volume.", 18, "upheld", "Yin Yoga & Yoga Nidra"),
      c("maya", "Poor connection", "A few freezes near the end.", 22, "upheld", "Evening Yin"),
    ];
    const r = (tid, subj, stars, text, by, ageDays, tags = []) => ({ tid, subj, stars, text, by, at: now - ageDays * day, tags });
    const reviews = [
      r("lakhi", "Hatha", 5, "Clear, calm and so precise. I finally understand my down dog.", "Elena R.", 2, ["Clear instructions", "Great corrections"]),
      r("lakhi", "Hatha", 5, "Feels like being in Rishikesh. Every morning before work.", "Mark T.", 5, ["Good energy"]),
      r("pramod", "Pranayama", 5, "The breath work changed my sleep. Deeply authentic.", "Aiko S.", 3, ["Clear instructions"]),
      r("pooja", "Yin", 5, "The Yoga Nidra at the end is pure magic.", "Lucía R.", 4, ["Calming"]),
      r("devendra", "Ashtanga", 4, "Strong class, clear counting. Started a bit late once.", "Tom W.", 6, ["Good energy"]),
      r("maya", "Yin", 5, "Perfect time for Europe, lovely gentle voice.", "Anna K.", 2, ["Calming", "Clear instructions"]),
      r("arjun", "Ashtanga", 3, "Great sequence but the connection keeps dropping.", "Mark T.", 6, ["Connection issues"]),
      r("sofia", "Meditation", 5, "My favourite 30 minutes of the week.", "Elena R.", 8, ["Calming"]),
    ];
    const S = (id, h, t, subj, len, lvl, tc, days, cap) => ({ id, h, t, subj, len, lvl, tc, days, cap });
    // Owner, 2026-12-05: three live classes a day, Monday to Saturday (India time). Teachers are SAMPLE assignments.
    const slots = [
      S("mhatha", 8.5, "Morning Hatha Yoga", "Hatha", 60, "All levels", "lakhi", [1, 2, 3, 4, 5, 6], 30),
      S("med", 10.5, "Meditation", "Meditation", 60, "All levels", "pramod", [1, 2, 3, 4, 5, 6], 30),
      S("ehatha", 16, "Evening Hatha Yoga", "Hatha", 60, "All levels", "devendra", [1, 2, 3, 4, 5, 6], 30),
    ];
    const users = [
      { id: "u-elena", role: "student", name: "Elena Rossi", email: "elena@example.com", google: "elena.rossi@gmail.com", pass: PW, toured: false, replays: true, age: 34 },
      { id: "u-lakhi", role: "teacher", name: "Yogi Lakhi Ram", email: "lakhi@example.com", pass: PW, tid: "lakhi", toured: false },
      { id: "u-maya", role: "teacher", name: "Maya Fernandes", email: "maya@example.com", pass: PW, tid: "maya", toured: false },
      { id: "u-daniel", role: "teacher", name: "Daniel Okoro", email: "daniel@example.com", pass: PW, tid: "daniel", toured: false },
      { id: "u-admin", role: "admin", name: "Yogenza Admin", email: "admin@yogenza.com", pass: PW, toured: false, title: "Owner" },
    ];
    // COINS + MEMBERSHIP (owner, 2026-12-06). All-inclusive: the student pays exactly this; GST (India) and the payment fee come out of it.
    // Teacher pay = Rs 60 per student, at least Rs 100, at most Rs 1,200 a class. So the most one student can ever cost is Rs 106 a class
    // (alone in a class: 100 pay + video), and every price below brings in more than that per class even used to the full:
    // the school is in profit in every case and no class is ever cancelled. Admin > Money refuses a price that breaks this.
    // TEACHER PAY (school owner, 2026-12-06): a fixed amount per class in steps by class size, Rs 130 up to Rs 700 at most.
    // Rs 130 even for one student, so weekly/monthly prices were raised until every plan brings in more than Rs 136 a class.
    const plans = { pay: { steps: [[1, 130], [5, 250], [9, 400], [13, 550], [17, 700]] }, video: 3, fixed: 5300, gst: 18, rate: 93, fx: { EUR: 0.94, GBP: 0.81, AUD: 1.55, CAD: 1.4 }, fee: { INR: 2.36, USD: 3.54, PP: 4.4, PPFIX: 0.3 }, replay: { INR: 299, USD: 4 }, list: [
      { id: "single", kind: "pack", name: "1 coin", n: 1, INR: 399, USD: 7, days: 30 },
      { id: "c5", kind: "pack", name: "Starter · 5 coins", n: 5, INR: 1499, USD: 25, days: 45 },
      { id: "c12", kind: "pack", name: "Bundle · 12 coins", n: 12, INR: 2999, USD: 55, days: 60 },
      { id: "c30", kind: "pack", name: "Treasure · 30 coins", n: 30, INR: 5999, USD: 99, days: 90 },
      { id: "w1", kind: "week", perDay: 1, name: "Weekly · 1 class a day", n: 6, INR: 1099, USD: 13 },
      { id: "w2", kind: "week", perDay: 2, name: "Weekly · 2 classes a day", n: 12, INR: 2099, USD: 22 },
      { id: "w3", kind: "week", perDay: 3, name: "Weekly · 3 classes a day", n: 18, INR: 3199, USD: 29, hidden: true },
      { id: "m1", kind: "month", perDay: 1, name: "Membership · 1 class a day", n: 26, INR: 4499, USD: 49 },
      { id: "m2", kind: "month", perDay: 2, name: "Membership · 2 classes a day", n: 52, INR: 8999, USD: 89 },
      { id: "m3", kind: "month", perDay: 3, name: "Membership · 3 classes a day", n: 78, INR: 13499, USD: 129, hidden: true },
    ] };
    users[0].wallet = { packs: [{ id: "k0", item: "c12", left: 5, exp: now + 20 * day, per: 250 }], month: null, freeUsed: true }; users[0].bookings = {}; users[0].cur = "USD";
    users[0].courses = { hatha30: { tier: "basic", done: ["hatha30-0-0", "hatha30-0-1", "hatha30-0-2", "hatha30-0-3", "hatha30-0-4", "hatha30-0-5", "hatha30-0-6", "hatha30-1-0", "hatha30-1-1", "hatha30-1-2", "hatha30-1-3", "hatha30-1-4"], quiz: {}, at: now - 14 * day } };
    users[0].learn = { days: Object.fromEntries([1, 2, 3, 5, 6, 8, 9, 10].map((d) => [new Date(now - d * day).toISOString().slice(0, 10), 900 + ((d * 431) % 1500)])), goal: 120 };
    const ledger = [];
    const names = ["Anna K.", "Mark T.", "Lucía R.", "Tom W.", "Aiko S.", "Ravi P."];
    [["c12", 2999, 1, "INR"], ["single", 7, 1, "USD"], ["m1", 49, 2, "USD"], ["c5", 1499, 3, "INR"], ["c12", 55, 4, "USD"], ["single", 399, 5, "INR"], ["m2", 7499, 6, "INR"]].forEach(([item, price, d, cur], i) => { const gst = cur === "USD" ? 0 : Math.round((price * 18) / 118), fee = cur === "USD" ? Math.round(price * plans.fee.USD) / 100 : Math.round((price * plans.fee.INR) / 100); ledger.push({ id: "s" + i, type: "sale", at: now - d * day, who: names[i % 6], item, cur, price, gst, fee, amount: price, inr: cur === "USD" ? price * plans.rate : price, ref: "TEST-" + (48210 + i) }); });
    [["lakhi", "Morning Hatha Yoga", 1, 18], ["lakhi", "Morning Hatha Yoga", 2, 22], ["lakhi", "Morning Hatha Yoga", 3, 9], ["pramod", "Meditation", 1, 14], ["pramod", "Meditation", 2, 27], ["devendra", "Evening Hatha Yoga", 1, 11], ["devendra", "Evening Hatha Yoga", 2, 31], ["lakhi", "Morning Hatha Yoga", 8, 16], ["pramod", "Meditation", 9, 12]].forEach(([tid, cls, d, students], i) => ledger.push({ id: "c" + i, type: "class", at: now - d * day, tid, cls, students, val: students * 160, paid: d > 7, pay: d > 7 ? [[1, 130], [5, 250], [9, 400], [13, 550], [17, 700]].reduce((a, [m, v]) => (students >= m ? v : a), 0) : 0 }));
    return { v: 15, plans, ledger, teachers, complaints, reviews, slots, users, students: 1284 };
  }
  const DBKEY = "yz-db-v7", SESSKEY = "yz-session-v5";
  let DB;
  try { DB = JSON.parse(localStorage.getItem(DBKEY)) || seed(); } catch { DB = seed(); }
  if (DB && DB.v === 7) { // v8: Balanced prices, GST + payment charge on top (keeps the phone's test data)
    const fresh = seed().plans; DB.plans.list = DB.plans.list.map((x) => { const y = fresh.list.find((z) => z.id === x.id); return y ? { ...x, INR: y.INR, USD: y.USD } : x; }); DB.plans.fee = fresh.fee; DB.v = 8;
    DB.ledger.forEach((x) => { if (x.type === "sale" && x.gst === undefined) x.gst = 0; });
  }
  if (DB && DB.v === 8) { DB.v = 9; DB.ledger.forEach((x) => { if (x.type === "sale") { x.amount = x.price; x.gst = x.cur === "USD" ? 0 : Math.round((x.price * 18) / 118); } }); } // v9: all-inclusive prices
  if (DB && DB.v === 9) { DB.v = 10; const e = (DB.users || []).find((x) => x.id === "u-elena"), sd = seed().users.find((x) => x.id === "u-elena"); if (e && !e.courses) e.courses = sd.courses; } // v10: recorded courses
  if (DB && DB.v === 10) { DB.v = 11; const fresh = seed().plans.list.filter((x) => x.kind === "week"); if (!DB.plans.list.some((x) => x.kind === "week")) { const i = DB.plans.list.findIndex((x) => x.kind === "month"); DB.plans.list.splice(i < 0 ? DB.plans.list.length : i, 0, ...fresh); } } // v11: weekly plans
  if (DB && DB.v === 11) { DB.v = 12; const fresh = seed().plans; // v12: coins + membership, per-student teacher pay; old plans kept (retired) for old receipts and packs
    const old = DB.plans.list.filter((x) => !fresh.list.some((y) => y.id === x.id)).map((x) => ({ ...x, retired: true })); DB.plans.list = [...fresh.list, ...old]; DB.plans.pay = fresh.pay; DB.plans.video = fresh.video; delete DB.plans.tiers; }
  if (DB && DB.v === 12) { DB.v = 13; const fresh = seed().plans; // v13: weekly + monthly, yearly retired
    const old = DB.plans.list.filter((x) => !fresh.list.some((y) => y.id === x.id)).map((x) => ({ ...x, retired: true })); DB.plans.list = [...fresh.list, ...old]; }
  if (DB && DB.v === 13) { DB.v = 14; DB.plans.pay = { share: 65, min: 100, max: 1500 }; DB.plans.fixed = 5300; DB.ledger.forEach((x) => { if (x.type === "class" && x.val === undefined) x.val = x.students * 160; }); } // v14: share-based teacher pay
  if (DB && DB.v === 14) { DB.v = 15; const fresh = seed().plans; DB.plans.pay = fresh.pay; // v15: stepped teacher pay, plan prices raised to cover Rs 130
    DB.plans.list = DB.plans.list.map((x) => { const y = fresh.list.find((z) => z.id === x.id); return y && !x.retired ? { ...x, INR: y.INR, USD: y.USD } : x; }); }
  if (!DB || DB.v !== 15) DB = seed();
  const save = () => { try { localStorage.setItem(DBKEY, JSON.stringify(DB)); } catch {} };
  let session = null;
  try { session = localStorage.getItem(SESSKEY); } catch {}
  const me = () => DB.users.find((u) => u.id === session) || null;
  const setSession = (id) => { session = id; try { id ? localStorage.setItem(SESSKEY, id) : localStorage.removeItem(SESSKEY); } catch {} };

  // ===================================================================== ranking
  // Score out of ~100 per subject:
  //   Bayesian rating (pulls teachers with few reviews towards 4.6) x 20
  //   minus upheld reports per 100 classes x 4 (max 20; open or dismissed reports never count)
  //   plus 8 for Hariom faculty (the school's own teachers rank higher by default)
  //   plus the admin's manual boost (-10 to +10).
  const PRIOR = 4.6, WEIGHT = 10;
  const stat = (t, s) => { const [n, a] = t.stats[s] || [0, 0]; return { n, a }; };
  const upheld = (t) => DB.complaints.filter((c) => c.tid === t.id && c.status === "upheld").length;
  const per100 = (t) => (t.classes ? (upheld(t) / t.classes) * 100 : 0);
  const reliability = (t) => Math.max(0, 100 - per100(t)).toFixed(1).replace(/\.0$/, "");
  const score = (t, s) => { const { n, a } = stat(t, s); const bayes = (PRIOR * WEIGHT + a * n) / (WEIGHT + n); return Math.round((bayes * 20 - Math.min(20, per100(t) * 4) + (t.hariom ? 8 : 0) + (t.boost || 0)) * 10) / 10; };
  const overall = (t) => { let n = 0, sum = 0; for (const s of t.subjects) { const x = stat(t, s); n += x.n; sum += x.a * x.n; } return { n, a: n ? sum / n : 0 }; };
  const live = (t) => t.status === "approved" && !t.suspended && !t.away;
  const ranking = (s) => Object.values(DB.teachers).filter((t) => live(t) && t.subjects.includes(s)).sort((a, b) => score(b, s) - score(a, s));
  const rankOf = (t, s) => ranking(s).findIndex((x) => x.id === t.id) + 1;
  const bestRank = (t) => t.subjects.map((s) => ({ s, r: rankOf(t, s), of: ranking(s).length })).filter((x) => x.r).sort((a, b) => a.r - b.r)[0];
  const TT = (id) => DB.teachers[id];

  // ===================================================================== money (TEST: no real payment ever happens)
  const rs = (n) => (n < 0 ? "−₹" : "₹") + Math.abs(Math.round(n)).toLocaleString("en-IN");
  const plan = (id) => DB.plans.list.find((x) => x.id === id);
  const CURS = [["INR", "₹", "Indian rupee"], ["USD", "$", "US dollar"], ["EUR", "€", "Euro"], ["GBP", "£", "British pound"], ["AUD", "A$", "Australian dollar"], ["CAD", "C$", "Canadian dollar"]];
  const FX = () => DB.plans.fx || { EUR: 0.94, GBP: 0.81, AUD: 1.55, CAD: 1.4 };
  const sym = (cur) => (CURS.find((c) => c[0] === cur) || CURS[1])[1];
  const money = (v, cur) => (cur === "INR" ? rs(v) : sym(cur) + (Math.round(v * 100) % 100 ? v.toFixed(2) : String(Math.round(v))));
  const priceIn = (x, cur) => (cur === "INR" ? x.INR : cur === "USD" ? x.USD : Math.ceil(x.USD * FX()[cur]));
  const perClass = (x, cur) => priceIn(x, cur) / x.n;
  const gstOf = (price, cur) => (cur !== "INR" ? 0 : Math.round((price * DB.plans.gst) / (100 + DB.plans.gst))); // GST inside an Indian price; foreign = export under LUT: 0%
  // Razorpay / PayPal fee, taken out of the price (the student pays exactly the price shown)
  const feeOf = (price, cur, method) => {
    const F = DB.plans.fee, pp = method === "PayPal", pct = cur === "INR" ? F.INR : pp ? F.PP : F.USD, fix = pp ? F.PPFIX || 0 : 0, v = (price * pct) / 100 + fix;
    return cur !== "INR" ? Math.round(v * 100) / 100 : Math.round(v);
  };
  const toInr = (v, cur) => (cur === "INR" ? v : cur === "USD" ? v * DB.plans.rate : (v / FX()[cur]) * DB.plans.rate);
  const netInr = (v, cur) => (cur !== "INR" ? toInr(v, cur) * (1 - DB.plans.fee.USD / 100) : (v - (v * DB.plans.gst) / (100 + DB.plans.gst)) * (1 - DB.plans.fee.INR / 100)); // what the school keeps from a price
  const tzCur = () => (/^Asia\/(Kolkata|Calcutta)$/.test(tz) ? "INR" : /^Europe\/London$/.test(tz) ? "GBP" : /^Europe\//.test(tz) ? "EUR" : /^Australia\//.test(tz) ? "AUD" : /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal)$/.test(tz) ? "CAD" : "USD");
  const curOf = () => { const c = S.cur || (me() && me().cur) || tzCur(); return CURS.some((x) => x[0] === c) ? c : "USD"; };
  const wallet = (u) => { const w = (u.wallet = u.wallet || { packs: [], month: null, freeUsed: false }); if (!w.packs) w.packs = []; return w; };
  const livePacks = (u) => wallet(u).packs.filter((p) => p.left > 0 && (!p.exp || p.exp > Date.now()));
  const credits = (u) => livePacks(u).reduce((a, p) => a + p.left, 0);
  const monthOn = (u) => { const m = wallet(u).month; return m && Date.now() < m.to ? m : null; };
  const bookings = (u) => (u.bookings = u.bookings || {});
  const ref = () => "TEST-" + Math.floor(10000 + Math.random() * 89999);
  const sales = () => DB.ledger.filter((x) => x.type === "sale");
  // ---------- teacher pay (school owner, 2026-12-06): a fixed amount for the class, in steps by how many students came:
  // Rs 130 for 1-4, 250 for 5-8, 400 for 9-12, 550 for 13-16, 700 for 17 or more (never more). Admin > Money edits the steps and
  // refuses any that would make a plan lose money in the worst case. (Before: 65% of the class money, kept below for the record.)
  // Each student in a class brings the value of that class: what one coin cost them, or their plan's price over the classes it
  // allows (after GST and payment fees). The teacher gets SHARE% of the class's total, never under MIN, never over MAX.
  // Members are paid provisionally at the plan's full-use value (the lowest it can be); when the plan ends, a top-up adds the
  // difference if they came to fewer classes. The school always keeps the rest: in profit in every case (Admin > Money checks).
  const NETF = (1 - 18 / 118) * (1 - 0.0236); // gross Indian price -> what the school keeps (the dearer case)
  const steps = () => DB.plans.pay.steps || [[1, 130]];
  const payVal = (val, n) => (n ? steps().reduce((a, [m, v]) => (n >= m ? v : a), 0) : 0); // the value is kept for the record; pay depends on class size
  const stepLabel = (i) => { const st = steps(), [m] = st[i], nx = st[i + 1]; return nx ? (nx[0] - 1 === m ? `${m}` : `${m}–${nx[0] - 1}`) : `${m}+`; };
  const tierText = () => steps().map(([, v], i) => `${rs(v)} for ${stepLabel(i)} student${stepLabel(i) === "1" ? "" : "s"}`).join(" · ");
  const shown = (x) => x && !x.hidden && !x.retired;
  // what the school keeps per class from a plan used to the FULL, in the worse of India / abroad (PayPal = the dearest charge)
  const keepPerClass = (x) => Math.min(netInr(x.INR, "INR"), toInr(x.USD * (1 - DB.plans.fee.PP / 100) - (DB.plans.fee.PPFIX || 0), "USD")) / x.n;
  // the least the school can keep per student-class from a plan: every student on it, every class used, any class size
  const planWorst = (x) => { const k = keepPerClass(x), V = DB.plans.video; let w = Infinity; for (let n = 1; n <= 40; n++) w = Math.min(w, (k * n - payVal(k * n, n) - V - V * n) / n); return w; };
  const classPay = (x) => (x.type === "topup" ? x.paid ? x.pay : payVal(x.base + x.add, x.students) - payVal(x.base, x.students) : x.paid ? x.pay : payVal(x.val ?? x.students * 160, x.students));
  const sessions = (tid) => DB.ledger.filter((x) => (x.type === "class" || x.type === "topup") && (!tid || x.tid === tid)).map((x) => ({ ...x, pay: classPay(x) }));
  // value one booking brings to the class it is used in
  const attendVal = (u, b) => { const w = wallet(u); if (b.kind === "credit") { const p = w.packs.find((x) => x.id === b.pid) || {}; return p.net ?? (p.per || 0) * NETF; } if (b.kind === "month" && w.month) return w.month.n ? w.month.net / w.month.n : (w.month.per || 0) * NETF; return 0; };
  // when a weekly / monthly / custom plan ends: share out what it really earned per class attended
  function settlePlan(u, m) {
    if (!m || m.settled || !m.n) return; m.settled = true;
    return; // stepped pay does not depend on what students paid, so there is nothing to top up (kept for a value-based rule)
    const att = (u.attend || []).filter((a) => a.mid === m.from); if (!att.length) return;
    const actual = m.net / att.length;
    for (const a of att) { const add = actual - a.val; if (add <= 0) continue; const c = DB.ledger.find((x) => x.id === a.cid); if (!c) continue;
      if (!c.paid) c.val += add; else DB.ledger.push({ id: "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), type: "topup", at: Date.now(), tid: c.tid, cls: c.cls, students: c.students, base: c.val, add, paid: false }); }
  }
  const settleAll = () => { let any = false; for (const u of DB.users) { const m = u.wallet && u.wallet.month; if (m && !m.settled && m.n && m.to < Date.now()) { settlePlan(u, m); any = true; } } if (any) save(); };
  const sum = (a, k) => a.reduce((t, x) => t + (x[k] || 0), 0);

  // ===================================================================== time
  const IST = 5.5 * 3600e3;
  const istNow = () => new Date(Date.now() + IST);
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return "your time zone"; } })();
  const istLabel = (h) => { const H = Math.floor(h), m = Math.round((h - H) * 60); return `${((H + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${H < 12 ? "am" : "pm"} IST`; };
  const startOf = (off, h) => { const n = istNow(); return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + off) + h * 3600e3 - IST); };
  const myTz = () => { const u = me(); return (u && u.prefs && u.prefs.tz) || tz; };
  const local = (d) => { try { return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", timeZone: myTz() }); } catch { return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); } };
  const TZS = ["Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney", "Europe/London", "Europe/Berlin", "Europe/Lisbon", "Europe/Stockholm", "Africa/Lagos", "America/New_York", "America/Chicago", "America/Los_Angeles"];
  const seats = (id, off) => { let x = 0; for (const c of id + off) x = (x * 31 + c.charCodeAt(0)) % 97; return 3 + (x % 14); };
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); const m = Math.floor(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m}:${String(s % 60).padStart(2, "0")}`; };
  const DEMO = { id: "demo", t: "Morning Hatha Flow", subj: "Hatha", len: 60, lvl: "All levels", tc: "lakhi", at: Date.now() + 4 * 60e3 + 20e3 };
  const keyDate = (k) => (k === "demo" ? startOf(0, 12).toISOString().slice(0, 10) : k.split(":")[1]);
  const dowOf = (date) => new Date(date + "T12:00:00Z").getUTCDay();
  const periodOf = (m) => (m && String(m.id).startsWith("custom") ? "custom" : m && String(m.id).startsWith("w") ? "weekly" : m && String(m.id).startsWith("y") ? "yearly" : "monthly");
  const Period = (m) => ({ weekly: "Weekly", yearly: "Yearly", monthly: "Monthly", custom: "Custom" })[periodOf(m)];
  const memWord = (m) => `${periodOf(m)} plan`;
  const isPeriodPlan = (x) => x && (x.kind === "month" || x.kind === "week" || x.kind === "year" || x.kind === "custom");
  // Upgrade credit: unused coins bought in the last 14 days are swapped into a monthly or yearly membership (whole coins, at what was paid
  // for them, never more than the price). The coins are taken out, so it is always a swap and never free classes. Test mode only for now:
  // live Razorpay needs the server-side wallet (D1) to price the order.
  const fromInr = (v, cur) => (cur === "INR" ? v : cur === "USD" ? v / DB.plans.rate : (v / DB.plans.rate) * FX()[cur]);
  // CUSTOMIZE MY PLAN (owner, 2026-12-06): the student picks D class days (2-26, Mon-Sat in a row) and K classes a day (1-3).
  // Price per class falls as the plan grows but never below Rs 175 / $2.00, so the school keeps at least Rs 144 a class
  // after GST and fees: more than the Rs 106 worst case. Always a little dearer than the matching fixed plan (the app says so).
  const CUSTOM = { minD: 2, maxD: 26, hardK: 10 };
  // Classes a day are NOT capped at 3: the most anyone can pick is the most live classes on any Monday-Saturday in the
  // schedule, so it grows by itself as teachers add classes. (Profit doesn't depend on it: the per-class floor covers every class.)
  const maxPerDay = () => { let m = 1; for (let d = 1; d <= 6; d++) m = Math.max(m, DB.slots.filter((x) => x.days.includes(d) && live(TT(x.tc))).length); return Math.min(CUSTOM.hardK, m); };
  function customPrice(D, K) {
    const N = D * K, inr = Math.max(175, 399 * Math.pow(N, -0.27)) * N, usd = Math.max(2, 7 * Math.pow(N, -0.37)) * N;
    return { INR: Math.ceil(inr / 10) * 10 - 1, USD: Math.ceil(usd) };
  }
  const customOf = (id) => { const m = /^custom:(\d+):(\d+)$/.exec(String(id)); if (!m) return null; const D = +m[1], K = +m[2];
    if (D < CUSTOM.minD || D > CUSTOM.maxD || K < 1 || K > CUSTOM.hardK) return null;
    return { id, kind: "custom", D, perDay: K, n: D * K, name: `Custom plan · ${D} days, ${K} a day`, ...customPrice(D, K) }; };
  // the date the D-th class day (Mon-Sat) ends, counting from the start day
  function classDaysEnd(from, D) { let t = from, left = D; // a day whose last class (4 pm IST) is over doesn't count
    for (let i = 0; i < 60 && left > 0; i++) { const d = new Date(t + IST); if (d.getUTCDay() !== 0 && !(i === 0 && d.getUTCHours() >= 17)) left--; if (left > 0) t += day; } const e = new Date(t + IST); return Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), 23, 59) - IST; }
  function upgradeCredit(u, x, cur) {
    const none = { amt: 0, coins: 0, take: [] };
    if (!u || !x || !(x.kind === "month" || x.kind === "year") || S.payLive) return none;
    const cap = toInr(priceIn(x, cur), cur); let inr = 0, coins = 0; const take = [];
    for (const p of livePacks(u).filter((p) => p.at && Date.now() - p.at < 14 * day).sort((a, b) => (a.exp || 9e15) - (b.exp || 9e15))) {
      let k = 0; while (k < p.left && inr + p.per <= cap) { inr += p.per; k++; } if (k) { take.push([p.id, k]); coins += k; }
    }
    const amt = cur === "INR" ? Math.floor(inr) : Math.floor(fromInr(inr, cur) * 100) / 100;
    return amt > 0 ? { amt, coins, take } : none;
  }
  const monthUsed = (u, date) => Object.entries(bookings(u)).filter(([k, b]) => b.kind === "month" && keyDate(k) === date).length;
  const monthCovers = (u, k) => { const m = monthOn(u); if (!m) return false; const d = keyDate(k), t = new Date(d + "T12:00:00Z").getTime(); return t >= m.from - day && t <= m.to && dowOf(d) !== 0 && monthUsed(u, d) < m.perDay; };
  function takeSession(u, k) { // monthly plan first (Mon-Sat, up to N a day), then the pack that expires soonest
    if (monthCovers(u, k)) return { kind: "month" };
    const p = livePacks(u).sort((a, b) => (a.exp || 9e15) - (b.exp || 9e15))[0];
    if (p) { p.left -= 1; return { kind: "credit", pid: p.id }; }
    return null;
  }
  function giveBack(u, b) { if (b.kind === "credit") { const p = wallet(u).packs.find((x) => x.id === b.pid); if (p) p.left += 1; } else if (b.kind === "free") wallet(u).freeUsed = false; }
  const sessionValue = (u, b) => (b.kind === "credit" ? (wallet(u).packs.find((x) => x.id === b.pid) || {}).per || 0 : b.kind === "month" ? (wallet(u).month || {}).per || 0 : 0);
  // ---------- class changes (owner, 2026-12-06): once a class is on the timetable, a teacher can't simply remove it.
  // With bookings, cancelling a date or stopping the class is a REQUEST with a reason; the team finds a substitute,
  // cancels and refunds, or says no. Students keep their place until then, and get their coin back if it is cancelled.
  const dateOf = (off) => startOf(off, 12).toISOString().slice(0, 10);
  const skipped = (sid, date) => (DB.skips || []).some((x) => x.sid === sid && x.date === date);
  const subOf = (sid, date) => ((DB.subs || []).find((x) => x.sid === sid && x.date === date) || {}).tc;
  const bookersOf = (sid, date) => DB.users.filter((u) => u.bookings && u.bookings[`${sid}:${date}`]);
  const bookedOn = (sl, off) => bookersOf(sl.id, dateOf(off)).length + (sl.created ? 0 : sl.cap - seats(sl.id, off)); // seeded classes carry the sample bookings
  const classDates = (sl, n = 14) => { const out = [], dow0 = istNow().getUTCDay(); for (let off = 0; off < n; off++) if (sl.days.includes((dow0 + off) % 7) && startOf(off, sl.h).getTime() > Date.now()) out.push({ off, date: dateOf(off), at: startOf(off, sl.h) }); return out; };
  const upcomingBooked = (sl) => classDates(sl).filter((d) => !skipped(sl.id, d.date)).reduce((a, d) => a + bookedOn(sl, d.off), 0);
  const openChange = (sid) => (DB.changes || []).find((c) => c.sid === sid && c.status === "open");
  const lastDecided = (sid) => (DB.changes || []).filter((c) => c.sid === sid && c.status !== "open" && Date.now() - (c.decidedAt || 0) < 7 * day).sort((a, b) => b.decidedAt - a.decidedAt)[0];
  function refundClass(sid, dates, why) { // give every booked student their coin / class back and tell them
    let n = 0; for (const u of DB.users) { const b = u.bookings || {}; for (const k of Object.keys(b)) { const [ks, kd] = k.split(":"); if (ks === sid && dates.includes(kd)) { giveBack(u, b[k]); (u.alerts = u.alerts || []).push({ t: `${b[k].name || "Your class"} on ${fmtDate(new Date(kd + "T12:00:00Z").getTime())} is cancelled${why ? ` (${why})` : ""}. ${b[k].kind === "credit" ? "Your coin is back." : b[k].kind === "free" ? "Your free class is back." : "It no longer counts against your plan."}`, at: Date.now() }); delete b[k]; n++; } } }
    return n;
  }
  const bkey = (sid, off) => `${sid}:${startOf(off, 12).toISOString().slice(0, 10)}`;
  const isBooked = (k) => !!bookings(me())[k];
  const REPLAYS = [{ t: "Traditional Hatha Yoga", tc: "lakhi", len: 60, ago: 1, left: 6 }, { t: "Pranayama & Meditation", tc: "pramod", len: 45, ago: 1, left: 6 }, { t: "Yin Yoga & Yoga Nidra", tc: "pooja", len: 60, ago: 2, left: 5 }, { t: "Evening Yin", tc: "maya", len: 60, ago: 3, left: 4 }];
  // ===================================================================== LIBRARY (recorded courses). SAMPLE list and prices.
  const LIB = [
    { id: "ytt200", type: "ttc", title: "200 Hour Yoga Teacher Training", sub: "The complete foundation to practise deeply and teach with confidence.", hours: 200, cover: "lakhi", teachers: ["lakhi", "pramod", "barinder", "devendra"], basic: { INR: 9999, USD: 199 }, full: { INR: 14999, USD: 299 },
      learn: ["Teach 70+ classical Hatha postures safely", "Pranayama, bandhas and meditation", "Yoga Sutras and the Gita, made practical", "Functional anatomy for yoga", "Sequencing and teaching methodology"],
      mods: [["Hatha asana", 14, 50], ["Pranayama and bandha", 8, 40], ["Meditation", 6, 35], ["Yoga philosophy", 10, 45], ["Anatomy and physiology", 8, 45], ["Teaching methodology", 8, 50]] },
    { id: "ytt100", type: "ttc", title: "100 Hour Yoga Teacher Training", sub: "A strong first step: half of the 200 hour, at your own pace.", hours: 100, cover: "abhishek", teachers: ["abhishek", "pramod", "barinder"], basic: { INR: 5999, USD: 119 }, full: { INR: 8999, USD: 179 },
      learn: ["Core Hatha postures with alignment", "Breathing practices for every day", "The eight limbs of yoga", "How to guide a short class"],
      mods: [["Hatha asana", 8, 45], ["Pranayama", 5, 35], ["Philosophy", 5, 40], ["Teaching basics", 4, 45]] },
    { id: "ytt300", type: "ttc", title: "300 Hour Advanced Teacher Training", sub: "For teachers ready to go deeper: advanced practice, therapy and mentoring.", hours: 300, cover: "pramod", teachers: ["pramod", "lakhi", "pooja", "barinder"], basic: { INR: 14999, USD: 299 }, full: { INR: 21999, USD: 449 },
      learn: ["Advanced asana and adjustments", "Yoga therapy foundations", "Advanced pranayama and meditation", "Teaching workshops and retreats"],
      mods: [["Advanced asana", 16, 55], ["Adjustments", 8, 45], ["Yoga therapy", 10, 50], ["Advanced pranayama", 8, 40], ["Mentoring and business", 6, 45]] },
    { id: "breath", type: "single", title: "The Breath: Pranayama", sub: "Calm the mind and steady the energy, one breath at a time.", cover: "pramod", teachers: ["pramod"], basic: { INR: 1499, USD: 29 }, full: { INR: 2499, USD: 49 },
      learn: ["Full yogic breath and ujjayi", "Nadi shodhana and bhramari", "A 15-minute daily routine"], mods: [["Foundations", 4, 18], ["Techniques", 6, 22], ["Daily practice", 3, 20]] },
    { id: "meditate", type: "single", title: "Meditation for Beginners", sub: "Learn to sit, settle and stay, in short daily sessions.", cover: "pooja", teachers: ["pooja"], basic: { INR: 1299, USD: 25 }, full: { INR: 2199, USD: 39 },
      learn: ["How to sit comfortably", "Breath, mantra and body scan", "Building a daily habit"], mods: [["Sitting", 3, 15], ["Techniques", 6, 18], ["Your practice", 3, 20]] },
    { id: "sutras", type: "single", title: "Yoga Sutras, Made Practical", sub: "Patanjali's teachings applied to modern life.", cover: "barinder", teachers: ["barinder"], basic: { INR: 1499, USD: 29 }, full: { INR: 2499, USD: 49 },
      learn: ["The eight limbs in daily life", "Yamas and niyamas", "The mind and its patterns"], mods: [["Introduction", 2, 25], ["The eight limbs", 8, 30], ["The mind", 4, 30]] },
    { id: "anatomy", type: "single", title: "Anatomy for Yoga Practice", sub: "Understand your body so every posture feels safer.", cover: "devendra", teachers: ["devendra"], basic: { INR: 1499, USD: 29 }, full: { INR: 2499, USD: 49 },
      learn: ["Spine, hips and shoulders", "Common injuries and how to avoid them", "Modifying postures for every body"], mods: [["Foundations", 4, 25], ["Joints", 6, 25], ["Safe practice", 4, 25]] },
    { id: "hatha30", type: "single", title: "Hatha Foundations in 30 Days", sub: "A gentle daily start for complete beginners.", cover: "abhishek", teachers: ["abhishek"], basic: { INR: 1999, USD: 39 }, full: null,
      learn: ["One short class every day", "Safe alignment from day one", "A routine you keep"], mods: [["Week 1", 7, 25], ["Week 2", 7, 25], ["Week 3", 7, 30], ["Week 4", 9, 30]] },
  ];
  // DEMO lesson videos from the school's YouTube channel (Hari Om Yoga Vidya School). Real lessons: encrypted HLS from R2.
  const YTV = { hatha: "LY1euI7Np_k", ashtanga: "3cLNJT6huag", philosophy: "p2atAq8Qo9A", pranayama: "xGhf0hIY5sg", meditation: "IvyKd2RmEsk", ytt: "QGBZhhDCTt4", warrior: "fMSbQkIRe5s", chaturanga: "GISROCzhmHE", camel: "vRSOzHdj18k", mind: "jtLbX4oqN1E" };
  const videoFor = (c, l) => { const k = (c.id + " " + l.mod).toLowerCase();
    const pool = /pranayama|breath|techniques|daily/.test(k) && c.id !== "meditate" ? ["pranayama"] : /meditat|sitting|your practice|the mind/.test(k) ? ["meditation", "mind"] : /philosoph|sutra|limb|introduction/.test(k) ? ["philosophy", "mind"]
      : /advanced asana|adjust/.test(k) ? ["ashtanga", "chaturanga"] : /hatha|asana|week/.test(k) ? ["hatha", "warrior", "camel", "chaturanga"] : ["warrior", "camel", "chaturanga", "hatha"];
    return YTV[pool[l.i % pool.length]]; };
  // Watch rule ported from hariomonlineyogaclasses.com (lib/lesson-progress.ts): a lesson is earned by WATCHING
  // 60% of it. Only genuine playback counts: gaps over 2 s between samples (seeks, stalls) earn nothing.
  const COMPLETE_RATIO = 0.6, MAX_DELTA = 2;
  const watchOf = (m, lid) => ((m && m.watch) || {})[lid] || { sec: 0, pos: ((m && m.pos) || {})[lid] || 0, dur: 0 };
  const watchPct = (m, lid) => { const w = watchOf(m, lid); return w.dur > 0 ? Math.min(100, Math.round((w.sec / w.dur) * 100)) : 0; };
  const QUIZ = [["In meditation, the spine is usually…", ["Tall and relaxed", "Bent forward", "Twisted"], 0], ["Ujjayi breath is breathed through the…", ["Nose", "Mouth", "Both, alternately"], 0], ["How many limbs does Patanjali's yoga have?", ["Eight", "Six", "Ten"], 0], ["Before teaching a new student, first ask about…", ["Injuries", "Their job", "Their music"], 0]];
  // REAL COURSES: scripts/export-catalog.mjs copies the published courses of hariomonlineyogaclasses.com (read only) into
  // catalog.json. When it has courses they replace the samples above; their lesson videos come from the same private S3
  // bucket through CloudFront signed URLs, issued by our Worker (/api/video) after the access check, as on the old site.
  const cleanId = (slug) => "r" + String(slug).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 40);
  function teacherFor(name) { const n = String(name || "").toLowerCase(); return (Object.values(DB.teachers).find((t) => n && (t.name.toLowerCase().includes(n.split(" ").slice(-1)[0]) || n.includes(t.name.toLowerCase().replace(/^yogi(ni)? /, "").split(" ")[0]))) || {}).id; }
  function fromCatalog(cat) {
    return cat.courses.map((c) => { const ids = [...new Set([c.instructor, ...c.teachers.map((t) => t.name)].map(teacherFor).filter(Boolean))], cover = ids[0] || "lakhi", hrs = (/(\d{2,3})\s*-?\s*hour/i.exec(c.title + " " + c.durationLabel) || [])[1];
      const real = c.modules.map((m) => m.lessons);
      return { id: cleanId(c.slug), slug: c.slug, type: hrs ? "ttc" : "single" /* the old site files every course as "yttc": a teacher training has hours in its title */, title: c.title, sub: c.subtitle || c.durationLabel || "", hours: hrs ? Number(hrs) : undefined, cover, teachers: ids.length ? ids : [cover],
        basic: { USD: c.priceUSD, INR: Math.max(99, Math.ceil((c.priceUSD * 93) / 100) * 100 - 1) }, full: null, learn: c.features || [],
        mods: c.modules.map((m) => [m.title, m.lessons.length, Math.max(1, Math.round(m.lessons.reduce((a, l) => a + (l.sec || 0), 0) / 60 / Math.max(1, m.lessons.length)))]), real }; });
  }
  let REAL = false;
  fetch("catalog.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((cat) => { if (!cat || !cat.courses || !cat.courses.length) return; LIB.splice(0, LIB.length, ...fromCatalog(cat)); REAL = true; render(); }).catch(() => {});
  const course = (id) => LIB.find((c) => c.id === id);
  const lessonsOf = (c) => c.real ? c.real.flatMap((ls, mi) => ls.map((l, i) => ({ id: `${c.id}-${mi}-${i}`, mi, i, mod: c.mods[mi][0], title: l.title, mins: l.sec ? Math.max(1, Math.round(l.sec / 60)) : 0, sec: l.sec || 0, preview: l.preview, mid: l.id, hasVideo: l.hasVideo }))) : c.mods.flatMap(([m, n, mins], mi) => [...Array(n)].map((_, i) => ({ id: `${c.id}-${mi}-${i}`, mi, i, mod: m, title: i === 0 ? `${m}: introduction` : `${m} · part ${i + 1}`, mins: mins + ((i * 7) % 11) - 5, preview: mi === 0 && i === 0 })));
  const courseMins = (c) => lessonsOf(c).reduce((a, l) => a + l.mins, 0);
  const allTimed = (ls) => ls.length && ls.every((l) => l.mins > 0); // real lessons may have no duration recorded yet: then show no totals
  const myCourse = (u, id) => (u && u.courses ? u.courses[id] : null);
  const coursePct = (u, c) => { const m = myCourse(u, c.id); return m ? Math.round((m.done.length / lessonsOf(c).length) * 100) : 0; };
  const nextLesson = (u, c) => { const m = myCourse(u, c.id) || { done: [] }; return lessonsOf(c).find((l) => !m.done.includes(l.id)) || lessonsOf(c)[0]; };
  const hm2 = (mins) => (mins >= 60 ? `${Math.floor(mins / 60)} h${mins % 60 ? ` ${mins % 60} min` : ""}` : `${mins} min`);
  // what a shop item is (plans, replays, courses), for checkout, receipts and payments
  function itemOf(id) {
    if (id === "replay") return { name: "Replays add-on (1 month)", INR: DB.plans.replay.INR, USD: DB.plans.replay.USD };
    if (String(id).startsWith("course:")) { const [, cid, tier] = id.split(":"), c = course(cid); if (!c) return { name: id, INR: 0, USD: 0 };
      if (tier === "upgrade") return { name: `${c.title}: certificate`, INR: c.full.INR - c.basic.INR, USD: c.full.USD - c.basic.USD, course: c };
      const pr = tier === "full" ? c.full : c.basic; return { name: `${c.title}${tier === "full" ? " + certificate" : ""}`, INR: pr.INR, USD: pr.USD, course: c }; }
    return plan(id) || customOf(id) || { name: id, INR: 0, USD: 0 };
  }
  const COURSES = [{ t: "Yoga for Beginners: 30 days", tc: "abhishek", pct: 40, n: "12 of 30 lessons" }, { t: "The Breath: a Pranayama course", tc: "pramod", pct: 100, n: "Completed" }];
  const LIMBS = [["Yama", "Ethics with others"], ["Niyama", "Discipline with yourself"], ["Asana", "Posture"], ["Pranayama", "Breath"], ["Pratyahara", "Turning inward"], ["Dharana", "Concentration"], ["Dhyana", "Meditation"], ["Samadhi", "Stillness"]];
  const REPORT_TYPES = ["Poor connection", "Audio problem", "Video frozen", "Teacher late or absent", "Inappropriate behaviour", "Something else"];
  const REVIEW_TAGS = ["Clear instructions", "Great corrections", "Good energy", "Calming", "Connection issues"];

  // ===================================================================== UI state
  const params = new URLSearchParams(location.search);
  // style trials: ?theme=zen | himalaya | marigold | tulsi | dusk (sage = the chosen Clay & Sage). Remembered on this phone.
  // Look: Light ("Deodar & Turmeric") / Dark ("Ganga Mist & Brass") / System (follows the phone), saved on this phone.
  // Style trials (?theme=gpt-jade etc.) override it until ?theme=default.
  const SKIN_OK = (t) => /^(sage|zen|himalaya|marigold|tulsi|dusk|gpt-[a-z]+(-d)?|gemv?-[a-z]+(-d)?)$/.test(t || "");
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
  const darkMQ = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function applyLook() {
    const h = document.documentElement, skin = lsGet("yz-skin"), ap = lsGet("yz-appearance") || "light";
    delete h.dataset.skin; delete h.dataset.mode; delete h.dataset.dark;
    if (SKIN_OK(skin)) { h.dataset.skin = skin; if (skin === "dusk" || skin.endsWith("-d")) h.dataset.dark = ""; }
    else if (ap === "dark" || (ap === "system" && darkMQ && darkMQ.matches)) { h.dataset.mode = "dark"; h.dataset.dark = ""; }
    const m = document.querySelector('meta[name="theme-color"]'), bg = getComputedStyle(h).getPropertyValue("--canvas").trim(); if (m && bg) m.content = bg;
  }
  { const t = params.get("theme"); if (t === "default" || t === "off") lsSet("yz-skin", null); else if (SKIN_OK(t)) lsSet("yz-skin", t); }
  applyLook();
  if (darkMQ) (darkMQ.addEventListener ? darkMQ.addEventListener("change", applyLook) : darkMQ.addListener(applyLook));
  const S = {
    auth: "start", join: params.get("join") === "teacher", js: 0, f: {}, err: "", sheet: null,
    tab: null, layer: null, tid: null, rid: null, day: 0, style: "All", seg: "classes", aseg: "apps", rseg: "open", rsubj: "Hatha",
    pending: null, buy: "p3", paying: "", receipt: null, cam: false, hand: false, chat: false, feel: null, streak: 14, joinedAt: 0, replay: null, tourI: 0, blobs: {},
  };
  const TABSETS = {
    student: [["library", "Library", "book"], ["schedule", "Schedule", "cal"], ["today", "Today", null], ["progress", "Progress", "progress"], ["me", "Me", "me"]],
    teacher: [["thome", "Home", "home"], ["tclasses", "Classes", "cal"], ["treviews", "Reviews", "star"], ["tearn", "Earnings", "wallet"], ["tprofile", "Profile", "me"]],
    admin: [["aover", "Overview", "home"], ["ateachers", "Teachers", "users"], ["areports", "Reports", "flag"], ["amoney", "Money", "wallet"], ["ateam", "Team", "team"]],
  };
  const HOME = { student: "today", teacher: "thome", admin: "aover" };
  const TITLES = { today: "Today", schedule: "Schedule", library: "Library", progress: "Progress", me: "Me", thome: "Home", tclasses: "My classes", treviews: "Reviews", tearn: "Earnings", amoney: "Money", tprofile: "Profile", aover: "Overview", ateachers: "Teachers", areports: "Reports", ateam: "Team" };
  const TOURS = {
    student: [
      [null, `Hi, I'm ${MASCOT}`, "The Yogenza octopus. Eight arms, the eight limbs of yoga. Let me show you around: it takes 20 seconds."],
      ["today", "Today", "Your next live class lives here. The Join button opens 10 minutes before class."],
      ["schedule", "Schedule and teachers", "Book classes in your own time zone. Switch to Teachers to see every teacher and their ranking in each subject."],
      ["library", "Library", "Recorded courses and teacher trainings, with or without a certificate. Replays of live classes live here too."],
      ["progress", "Eight arms, eight limbs", `${MASCOT} lights up an arm for each limb of yoga as your practice grows.`],
      ["me", "You", "Your plan, bookings, reminders and help. After each class you can review your teacher, and report a problem any time."],
    ],
    teacher: [
      [null, "Welcome, teacher", "This is your teaching space on Yogenza. A quick look around."],
      ["thome", "Home", "Your application status, your next class and how students rate you."],
      ["tclasses", "Classes", "Schedule live classes once you are approved. Students book them straight away."],
      ["treviews", "Reviews and reports", "Students review every class and can report a problem. Our team checks every report before it counts."],
      ["tprofile", "Profile", "Your public profile, bio and certificates. Keep it current: it decides who books you."],
    ],
    admin: [
      [null, "Admin", "You see everything. A quick tour of your tools."],
      ["aover", "Overview", "What needs you today: new teacher applications and open reports."],
      ["ateachers", "Teachers", "Check applications and certificates, approve teachers, and see the ranking for every subject."],
      ["areports", "Reports", "Students' complaints. Uphold them (counts against the teacher) or dismiss them (for example, the student's own internet)."],
      ["ateam", "Team", "Your team's access, and demo tools."],
    ],
  };

  // ===================================================================== AUTH (login screen has NO teacher sign-up)
  function auth() {
    const f = S.f, err = S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : "";
    const back = (to) => `<button class="back" data-a="auth" data-to="${to}" aria-label="Back">${ic("back", 24, 2)}</button>`;
    const pw = (key, label, ac) => `<label class="lbl">${label}<span class="pw"><input class="inp" data-f="${key}" type="${S.showPw ? "text" : "password"}" value="${esc(f[key] || "")}" autocomplete="${ac}"><button type="button" data-a="showpw">${S.showPw ? "Hide" : "Show"}</button></span></label>`;
    const google = `<button class="gbtn" data-a="google"><span class="g">G</span>Continue with Google</button>`;
    if (S.auth === "start") return `<div class="welcome"><div class="wt"><div class="logo" role="img" aria-label="Yogenza: Authentic Yoga for New Generation"></div><p>Live yoga classes with the teachers of Hariom Yoga Vidya School, Rishikesh.</p></div>
      <div class="wb">${google}<button class="btn ghost" data-a="auth" data-to="login">Sign in with email</button>
        <p class="note">New here? <button class="link" data-a="auth" data-to="signup">Create an account</button></p>
        <div class="demo"><span class="hint">PROTOTYPE · try each kind of user (password ${PW})</span><div class="row"><button class="chip" data-a="demo" data-u="u-elena">Student</button><button class="chip" data-a="demo" data-u="u-lakhi">Teacher</button><button class="chip" data-a="demo" data-u="u-daniel">New teacher</button><button class="chip" data-a="demo" data-u="u-admin">Admin</button></div>
        <div class="row"><a class="link" href="?join=teacher">Teacher sign-up link (as from an ad)</a><button class="link" data-a="reset">Reset demo</button></div></div></div></div>`;
    if (S.auth === "login") return `<div class="auth">${back("start")}<h2>Welcome back</h2>
      <div class="form"><label class="lbl">Email<input class="inp" data-f="email" type="email" inputmode="email" autocomplete="email" value="${esc(f.email || "")}"></label>${pw("pass", "Password", "current-password")}
      ${err}<button class="btn" data-a="login">Sign in</button><button class="link" style="justify-self:center" data-a="auth" data-to="forgot">Forgot password?</button></div>
      <div class="or">or</div>${google}<p class="note">New here? <button class="link" data-a="auth" data-to="signup">Create an account</button></p></div>`;
    if (S.auth === "signup") return `<div class="auth">${back("start")}<h2>Create your account</h2><p class="sub">Free to join. Your first live class is on us.</p>
      ${google}<div class="or">or with email</div>
      <div class="form"><label class="lbl">Your name<input class="inp" data-f="name" autocomplete="name" value="${esc(f.name || "")}"></label>
      <label class="lbl">Email<input class="inp" data-f="email" type="email" inputmode="email" autocomplete="email" value="${esc(f.email || "")}"></label>
      ${pw("pass", "Password", "new-password")}<span class="hint" style="margin-top:-8px">At least 8 characters, with a letter and a number.</span>
      ${ageBlock(f)}
      <button class="checkrow ${f.agree ? "on" : ""}" data-a="tick" data-k="agree"><span class="box">${f.agree ? ic("check", 16, 3) : ""}</span><span>I agree to the Terms and the Privacy Policy.</span></button>
      ${err}<button class="btn" data-a="signup">Create account</button></div>
      <p class="note">Already have an account? <button class="link" data-a="auth" data-to="login">Sign in</button></p></div>`;
    if (S.auth === "verify") return `<div class="auth">${back("signup")}<h2>Check your email</h2><p class="sub">We sent a 6-digit code to <b>${esc(f.email)}</b>. It keeps fake sign-ups out.</p>
      <div class="form"><input class="inp code" data-f="code" inputmode="numeric" maxlength="6" placeholder="······" aria-label="6-digit code" value="${esc(f.code || "")}">${err}<button class="btn" data-a="verify">Verify and continue</button>
      <button class="link" style="justify-self:center" data-a="toast" data-m="New code sent">Send a new code</button><p class="hint" style="text-align:center">Prototype: any 6 digits work.</p></div></div>`;
    if (S.auth === "forgot") return `<div class="auth">${back("login")}<h2>Reset your password</h2><p class="sub">We will email you a link to choose a new one.</p>
      <div class="form"><label class="lbl">Email<input class="inp" data-f="email" type="email" inputmode="email" value="${esc(f.email || "")}"></label>${err}<button class="btn" data-a="forgot">Send reset link</button></div></div>`;
    if (S.auth === "gnew") return `<div class="auth">${back("start")}<h2>New Google account</h2><p class="sub">In the real app Google's own window opens here. For the prototype, type a name and Gmail address.</p>
      <div class="form"><label class="lbl">Name<input class="inp" data-f="name" value="${esc(f.name || "")}"></label><label class="lbl">Gmail<input class="inp" data-f="email" type="email" value="${esc(f.email || "")}"></label>${ageBlock(f)}${err}<button class="btn" data-a="gnew">Continue</button></div></div>`;
    return "";
  }
  const googleSheet = () => `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:18px">Choose an account</b><p class="sub">to continue to Yogenza${S.join ? " as a teacher" : ""}</p>
    ${S.join ? "" : `<button class="qrow" data-a="gpick" data-u="u-elena"><span class="av ini">ER</span><span><div class="t">Elena Rossi</div><div class="sub">elena.rossi@gmail.com</div></span><span></span></button>`}
    <button class="qrow" data-a="gother"><span class="av ini">${ic("plus", 20)}</span><span><div class="t">Use another account</div></span><span></span></button><p class="hint">Prototype stand-in for Google's sign-in window.</p></div></div>`;

  function newUser(role, name, email, pass, provider) {
    const id = "u-" + Math.random().toString(36).slice(2, 9);
    const u = { id, role, name, email: email.toLowerCase(), pass: pass || null, provider, toured: false, created: Date.now() };
    if (role === "teacher") { const tid = "t" + id.slice(2); DB.teachers[tid] = { id: tid, name, photo: "", hariom: false, city: "", years: "", stats: {}, subjects: [], classes: 0, bio: "", status: "draft", boost: 0, suspended: false, langs: "", certs: [], applied: 0, step: 1 }; u.tid = tid; }
    DB.users.push(u); save(); return u;
  }
  const ageOf = (dob) => { if (!dob) return null; const d = new Date(dob + "T00:00:00"); if (isNaN(d)) return null; const n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  const ageBlock = (f) => { const a = ageOf(f.dob); return `<label class="lbl">Date of birth<input class="inp" data-f="dob" data-redraw type="date" max="${new Date().toISOString().slice(0, 10)}" value="${esc(f.dob || "")}"></label>${a !== null && a < 18 ? `<div class="card" style="background:var(--clay-soft);box-shadow:none;display:grid;gap:12px"><b>Under 18: a parent or guardian joins you</b><p class="sub">Students of any age are welcome. We need a parent's consent and send them a copy of every booking.</p><label class="lbl">Parent or guardian's name<input class="inp" data-f="pname" value="${esc(f.pname || "")}"></label><label class="lbl">Their email<input class="inp" data-f="pemail" type="email" value="${esc(f.pemail || "")}"></label><button class="checkrow ${f.pok ? "on" : ""}" data-a="tick" data-k="pok"><span class="box">${f.pok ? ic("check", 16, 3) : ""}</span><span>I am the parent or guardian, or they are here with me and agree.</span></button></div>` : ""}`; };
  const ageErr = (f) => { const a = ageOf(f.dob); if (a === null) return "Please enter your date of birth."; if (a < 3 || a > 110) return "Please check the date of birth."; if (a < 18) { if (!(f.pname || "").trim()) return "Please enter a parent or guardian's name."; if (!validEmail(f.pemail)) return "Please enter the parent or guardian's email."; if (!f.pok) return "A parent or guardian must agree."; } return ""; };
  const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e || "");
  const validPw = (p) => (p || "").length >= 8 && /[a-z]/i.test(p) && /\d/.test(p);
  function signIn(u) {
    setSession(u.id); S.f = {}; S.err = ""; S.sheet = null; S.layer = null; S.tab = HOME[u.role]; S.tourI = 0;
    if (u.role === "teacher") { const t = TT(u.tid); if (t && t.status === "draft") { S.join = true; S.js = t.step || 1; } }
    if (u.role !== "teacher" && S.join) { S.join = false; history.replaceState(null, "", location.pathname); }
  }

  // intro video: optional, shown with the bio. In the prototype a fresh upload plays in this session only.
  const mmssd = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  function videoShow(t) {
    if (!t.video) return "";
    const url = S.blobs["v:" + t.id];
    if (url) return `<video class="introvid" src="${url}" controls playsinline preload="metadata"${t.photo ? ` poster="${t.photo}"` : ""}></video>`;
    return `<button class="introtile" data-a="toast" data-m="Sample teacher: their real intro video plays here">${t.photo ? `<img src="${t.photo}" alt="">` : ""}<span class="pl">${ic("play", 30, 2)}</span><span class="du">Intro · ${mmssd(t.video.dur || 60)}</span></button>`;
  }
  function videoEdit(v, tid, key) {
    const url = S.blobs["v:" + tid];
    return `<div class="card" style="box-shadow:none;border:1px solid var(--line);display:grid;gap:10px"><div class="row"><b class="grow">Intro video</b><span class="badge mute">Optional</span><span class="badge ok">Recommended</span></div>
      <p class="sub">30 to 90 seconds: say hello, where you trained and how you teach. Students who can see and hear you before class book you more often.</p>
      ${v ? `${url ? `<video class="introvid" src="${url}" controls playsinline preload="metadata"></video>` : ""}<div class="file"><span class="fi">${ic("play", 18, 2)}</span><span><div class="nm">${esc(v.name)}</div><div class="hint">${mmssd(v.dur || 0)} · ${Math.max(1, Math.round((v.size || 0) / 1048576))} MB</div></span><button class="ib" data-a="rmvideo" data-k="${key}" aria-label="Remove video">${ic("trash", 20)}</button></div>`
        : `<div class="drop">${ic("upload", 26)}<b>Record or upload a video</b><span>Up to 3 minutes · MP4 or MOV</span><input type="file" data-file="${key}" accept="video/*" aria-label="Intro video"></div>`}
      <p class="hint">Tips: face a window for light, phone at eye level, quiet room.</p></div>`;
  }

  // ===================================================================== TEACHER APPLICATION (?join=teacher)
  const JSTEPS = ["Account", "About you", "Teaching", "Certificates", "Profile", "Review"];
  function join() {
    const u = me(); const t = u && u.tid ? TT(u.tid) : null; const f = S.f; const err = S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : "";
    const head = (i, title, sub) => `<div class="steps">${JSTEPS.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div><span class="roletag">Step ${i + 1} of 6 · ${JSTEPS[i]}</span><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ""}`;
    const nav = (i) => `${err}<div class="acts">${i > 1 ? `<button class="btn ghost" data-a="jback">Back</button>` : "<span></span>"}<button class="btn" data-a="jnext">${i === 5 ? "Submit application" : "Continue"}</button></div>`;
    const field = (k, label, ph = "", type = "text") => `<label class="lbl">${label}<input class="inp" data-f="${k}" type="${type}" placeholder="${ph}" value="${esc(f[k] ?? (t && t[k]) ?? "")}"></label>`;
    if (!u || !t) return `<div class="auth"><div class="steps">${JSTEPS.map((_, k) => `<i class="${k === 0 ? "on" : ""}"></i>`).join("")}</div><span class="roletag">Teach on Yogenza</span><h2>Apply to teach live classes</h2>
      <p class="sub">Teach students around the world from wherever you are. Every teacher is checked by the Hariom Yoga Vidya School team: your certificates, a short demo class, and then your profile goes live.</p>
      <button class="gbtn" data-a="google"><span class="g">G</span>Continue with Google</button><div class="or">or with email</div>
      <div class="form">${field("name", "Full name")}${field("email", "Email", "", "email")}<label class="lbl">Password<span class="pw"><input class="inp" data-f="pass" type="${S.showPw ? "text" : "password"}" value="${esc(f.pass || "")}" autocomplete="new-password"><button type="button" data-a="showpw">${S.showPw ? "Hide" : "Show"}</button></span></label><span class="hint" style="margin-top:-8px">At least 8 characters, with a letter and a number.</span>
      ${err}<button class="btn" data-a="jcreate">Start my application</button></div><p class="note">Already applied? <button class="link" data-a="jlogin">Sign in</button></p></div>`;
    const i = S.js;
    let body = "";
    if (i === 1) body = head(1, "About you", "As it should appear to students and on your certificate.") + `<div class="form">${field("name", "Full name")}${field("city", "City and country", "Lisbon, Portugal")}${field("phone", "WhatsApp number", "+351 …", "tel")}${field("langs", "Languages you teach in", "English, Portuguese")}</div>`;
    if (i === 2) { const sel = f.subjects || t.subjects || []; body = head(2, "What you teach", "Pick every subject you are qualified to teach. You are ranked separately in each one.") + `<div class="form"><div class="subjects">${SUBJECTS.map((s) => `<button class="chip ${sel.includes(s) ? "on" : ""}" data-a="subj" data-s="${s}">${s}</button>`).join("")}</div>
      <label class="lbl">Years of teaching<select class="inp" data-f="years">${["", "Less than 1", "1-2", "3-5", "6-10", "More than 10"].map((y) => `<option ${String(f.years ?? t.years) === y ? "selected" : ""}>${y}</option>`).join("")}</select></label>${f.noya ?? t.noya ? "" : field("ya", "Yoga Alliance ID", "e.g. 123456")}<button class="checkrow ${f.noya ?? t.noya ? "on" : ""}" data-a="tick" data-k="noya"><span class="box">${f.noya ?? t.noya ? ic("check", 16, 3) : ""}</span><span>I'm not registered with Yoga Alliance</span></button></div>`; }
    if (i === 3) { const certs = f.certs || t.certs || []; body = head(3, "Your certificates", "Upload your teacher training certificates as PDF or photos. We check each one with the school that issued it.") + `<div class="drop">${ic("upload", 28)}<b>Tap to add certificates</b><span>PDF, JPG or PNG · up to 10 MB each</span><input type="file" data-file="certs" accept=".pdf,image/*" multiple aria-label="Add certificates"></div>
      <div class="files">${certs.map((c, k) => `<div class="file"><span class="fi">${/\.pdf$/i.test(c.name) ? "PDF" : "IMG"}</span><span><div class="nm">${esc(c.name)}</div><div class="hint">${Math.max(1, Math.round(c.size / 1024))} KB</div></span><button class="ib" data-a="rmcert" data-k="${k}" aria-label="Remove">${ic("trash", 20)}</button></div>`).join("")}</div>`; }
    if (i === 4) { const ph = f.photo ?? t.photo; const bio = f.bio ?? t.bio ?? ""; body = head(4, "Your profile", "This is what students see before they book you.") + `<div class="form"><div class="row" style="gap:16px">${ph ? `<img class="av lg" src="${ph}" alt="">` : `<span class="av lg ini">${ini(f.name || t.name)}</span>`}<div class="drop" style="flex:1;padding:14px"><b>${ph ? "Change photo" : "Add a photo"}</b><span>Face clearly visible</span><input type="file" data-file="photo" accept="image/*" aria-label="Profile photo"></div></div>
      <label class="lbl">Short bio<textarea class="inp area" data-f="bio" maxlength="600" placeholder="Your training, your style, who your classes are for.">${esc(bio)}</textarea><span class="hint" data-count-bio>${bio.length} / 600 · at least 80</span></label>${videoEdit(f.video !== undefined ? f.video : t.video, t.id, "video")}</div>`; }
    if (i === 5) { const ag = f.ag || {}; const A = [["net", "I teach from a quiet place with my own camera, microphone and a stable internet connection, camera on."], ["time", "I will start on time and cancel at least 24 hours ahead."], ["rev", "Students can review my classes and report problems, and this affects my ranking."], ["true", "Everything in my application is true. False certificates mean removal."]];
      body = head(5, "Check and submit", "") + `<section class="card"><div class="row">${av(t, "lg")}<div><b>${esc(t.name)}</b><p class="sub">${esc(t.city)} · ${esc(t.langs)}</p></div></div><div class="tags" style="margin-top:12px">${t.subjects.map((s) => `<span class="pill soft">${s}</span>`).join("")}</div><p class="sub" style="margin-top:10px">${t.certs.length} certificate${t.certs.length === 1 ? "" : "s"} · ${esc(t.years)} years teaching</p></section>
      <div class="form">${A.map(([k, txt]) => `<button class="checkrow ${ag[k] ? "on" : ""}" data-a="agree" data-k="${k}"><span class="box">${ag[k] ? ic("check", 16, 3) : ""}</span><span>${txt}</span></button>`).join("")}</div>`; }
    if (i === 6) return `<div class="auth" style="justify-content:space-between;text-align:center"><div style="display:grid;gap:14px;margin-top:8vh">${astha("tree", "pop sway", "width:210px;margin:0 auto")}<h2>Application received</h2><p class="sub">Thank you, ${esc(t.name.split(" ")[0])}. Our team checks your certificates and will email you within 3 working days to book a short demo class.</p></div><button class="btn sage" data-a="jdone">Go to my teacher dashboard</button></div>`;
    return `<div class="auth">${body}${nav(i)}</div>`;
  }
  function jcommit() {
    const u = me(); const t = TT(u.tid); const f = S.f; const i = S.js;
    if (i === 1) { if (!(f.name ?? t.name)?.trim() || !(f.city ?? t.city)?.trim() || !(f.phone ?? t.phone)?.trim() || !(f.langs ?? t.langs)?.trim()) return "Please fill in every field."; Object.assign(t, { name: (f.name ?? t.name).trim(), city: (f.city ?? t.city).trim(), phone: (f.phone ?? t.phone).trim(), langs: (f.langs ?? t.langs).trim() }); u.name = t.name; }
    if (i === 2) { const sel = f.subjects || t.subjects; if (!sel.length) return "Pick at least one subject."; if (!(f.years ?? t.years)) return "Tell us how long you have been teaching."; t.subjects = sel; t.stats = Object.fromEntries(sel.map((s) => [s, t.stats[s] || [0, 0]])); const noya = !!(f.noya ?? t.noya), ya = (f.ya ?? t.ya ?? "").trim(); if (!noya && !ya) return "Enter your Yoga Alliance ID, or tick that you're not registered."; t.years = f.years ?? t.years; t.ya = noya ? "" : ya; t.noya = noya; }
    if (i === 3) { const c = f.certs || t.certs; if (!c.length) return "Add at least one certificate."; t.certs = c.map((x) => ({ name: x.name, size: x.size, status: "review" })); }
    if (i === 4) { const bio = (f.bio ?? t.bio ?? "").trim(); const ph = f.photo ?? t.photo; if (!ph) return "Please add a profile photo: students want to see who they will practise with."; if (bio.length < 80) return `Your bio needs at least 80 characters (now ${bio.length}).`; t.bio = bio; t.photo = ph; t.video = f.video !== undefined ? f.video : t.video || null; }
    if (i === 5) { const ag = f.ag || {}; if (!["net", "time", "rev", "true"].every((k) => ag[k])) return "Please tick all four to submit."; t.status = "pending"; t.applied = Date.now(); }
    t.step = i + 1; save(); return "";
  }

  // ===================================================================== STUDENT
  const tlink = (tid, inner) => `<button class="row" style="gap:8px;text-align:left" data-a="tprof" data-t="${tid}">${inner}</button>`;
  function today() {
    const left = DEMO.at - Date.now(), canJoin = left <= 10 * 60e3, t = TT(DEMO.tc);
    const later = []; const dow0 = istNow().getUTCDay();
    for (let off = 0; off < 7 && later.length < 3; off++) for (const s of [...DB.slots].sort((a, b) => a.h - b.h)) { const at = startOf(off, s.h); if (live(TT(s.tc)) && s.days.includes((dow0 + off) % 7) && at.getTime() > Date.now() + 15 * 60e3 && !skipped(s.id, dateOf(off)) && later.length < 3) later.push({ s, at, off }); }
    const wk = ["M", "T", "W", "T", "F", "S", "S"], todayIdx = (istNow().getUTCDay() + 6) % 7;
    const u0 = me(), cl = LIB.find((x) => myCourse(u0, x.id) && coursePct(u0, x) < 100), nl = cl && nextLesson(u0, cl);
    const done = wk.filter((_, i) => i < todayIdx).length;
    const al = (u0.alerts || [])[0];
    return `<p class="hello">Namaste, ${esc(u0.name.split(" ")[0])}</p>${al ? `<section class="nudge">${astha("oops", "", "width:50px;flex:none")}<span class="grow"><b>Class update</b><span>${esc(al.t)}</span></span><button class="chip on" data-a="alertok">OK</button></section>` : ""}${nudge(u0)}
    <section class="card nextc"><div class="nrow"><div class="nimg"><img src="${t.photo}" alt="">${left <= 0 ? '<span class="live"><span class="dot"></span>Live</span>' : ""}</div>
      <div class="ninfo"><span class="ntag">${left > 0 ? `Next class · starts in <b class="count" data-count>${mmss(left)}</b>` : "Live now · join"}</span><b class="t">${DEMO.t}</b>${tlink(t.id, `<span class="sub">${esc(t.name)} · ${DEMO.len} min</span>`)}</div></div>
      ${isBooked("demo") ? `<button class="btn" data-a="layer" data-l="wait" ${canJoin ? "" : "disabled"}>${canJoin ? "Join class" : "Booked ✓ · join opens 10 min before"}</button>` : `<button class="btn" data-a="book" data-k="demo" data-at="${DEMO.at}" data-len="${DEMO.len}" data-t="${t.id}" data-n="${DEMO.t}">Book · ${!wallet(u0).freeUsed ? "your first is free" : monthCovers(u0, "demo") ? `in your ${memWord(monthOn(u0))}` : "1 coin"}</button>`}</section>
    <section class="card streak2">${astha("diya", "", "width:38px;flex:none")}<span class="sk"><b>${S.streak}-day streak</b><span class="sub">${done} of 6 this week</span></span><span class="days">${wk.map((d, i) => `<i class="${i < todayIdx ? "on" : i === todayIdx ? "today" : ""}">${d}</i>`).join("")}</span></section>
    <div class="sech"><p class="sec">Coming up</p><button class="link" data-a="tab" data-v="schedule">Full schedule</button></div>
    <div class="list">${later.map(({ s, at, off }) => { const k = bkey(s.id, off), b = isBooked(k), mine = ((u0.profile && u0.profile.slots) || []).includes(s.id); return `<div class="card mini ${mine ? "mine" : ""}"><span class="tm">${local(at)}<small>${off === 0 ? "Today" : off === 1 ? "Tomorrow" : at.toLocaleDateString([], { weekday: "short" })}</small></span><span><div class="t">${s.t}${mine ? ' <span class="badge ok yt">Your time</span>' : ""}</div><div class="sub">${TT(s.tc).name} · ${s.len} min</div></span><button class="btn book ${b ? "booked" : ""}" data-a="book" data-k="${k}" data-at="${at.getTime()}" data-len="${s.len}" data-t="${s.tc}" data-n="${esc(s.t)}">${b ? ic("check", 18, 2.2) + "Booked" : "Book"}</button></div>`; }).join("")}</div>
    ${cl ? `<div class="sech"><p class="sec">Continue learning</p><button class="link" data-a="tab" data-v="library">Library</button></div><button class="mycourse" data-a="lesson" data-v="${nl.id}"><img src="${TT(cl.cover).photo}" alt=""><span class="grow"><b>${esc(cl.title)}</b><span class="sub">${esc(nl.title)}${nl.mins ? ` · ${nl.mins} min` : ""}</span><span class="meter"><i style="width:${coursePct(u0, cl)}%"></i></span></span><span class="pctn">${ic("play", 18, 2.4)}</span></button>` : ""}`;
  }
  function creditChip(u) {
    const c = credits(u), m = monthOn(u), w = wallet(u);
    const label = m ? `${Period(m)}${c ? ` +${c}` : ""}` : c ? `${c} coin${c === 1 ? "" : "s"}` : !w.freeUsed ? "1 free" : "Buy";
    const low = !m && w.freeUsed && c <= 1;
    return `<button class="credit ${low ? "low" : ""}" data-a="plans" aria-label="${m ? `${memWord(m)}` : `${c} coins`}. Plans"><img class="coinic" src="img/coin-s.webp" alt=""><span>${label}</span></button>`;
  }
  function nudge(u) {
    const c = credits(u), m = monthOn(u), w = wallet(u), soon = livePacks(u).filter((p) => p.exp && p.exp - Date.now() < 7 * day).sort((a, b) => a.exp - b.exp)[0];
    const n = (title, text, btn) => `<section class="nudge">${astha("ticket", "", "width:54px;flex:none")}<span class="grow"><b>${title}</b><span>${text}</span></span><button class="chip on" data-a="plans">${btn}</button></section>`;
    if (soon) return n(`${soon.left} coin${soon.left === 1 ? "" : "s"} expire${soon.left === 1 ? "s" : ""} ${fmtDate(soon.exp)}`, "Book classes before they run out.", "Top up");
    if (m && m.to - Date.now() < (periodOf(m) === "weekly" ? 2 : 5) * day) return n(`Your ${memWord(m)} ends ${fmtDate(m.to)}`, periodOf(m) === "weekly" ? "Liked the week? A membership costs less per class." : "Renew to keep practising every day.", periodOf(m) === "weekly" ? "See plans" : "Renew");
    if (!m && w.freeUsed && c === 1) return n("1 coin left", "Top up so you don't miss a class.", "Top up");
    if (!m && w.freeUsed && c === 0) return n("No coins left", "Buy coins, or join as a member to practise every day.", "Plans");
    return "";
  }
  const costLabel = (k) => { const u = me(), w = wallet(u); return !w.freeUsed ? "free for you" : monthCovers(u, k) ? `in your ${memWord(monthOn(u))}` : "1 coin"; };
  function walletCard() {
    const u = me(), w = wallet(u), c = credits(u), m = monthOn(u), soon = livePacks(u).filter((p) => p.exp).sort((a, b) => a.exp - b.exp)[0];
    const title = m ? `${Period(m)} · up to ${m.perDay} class${m.perDay > 1 ? "es" : ""} a day` : `${c} coin${c === 1 ? "" : "s"}`;
    const sub = m ? `Mon–Sat until ${fmtDate(m.to)}${c ? ` · plus ${c} coin${c === 1 ? "" : "s"}` : ""}` : c ? (soon ? `1 coin = 1 class · use by ${fmtDate(soon.exp)}` : "1 coin = 1 class") : w.freeUsed ? "No coins or membership yet" : "Your first class is free";
    return `<section class="card sage row" style="gap:14px">${octo("", "var(--surface)", "width:64px;flex:none")}<div class="grow"><b>${title}</b><p class="sub" style="margin-top:2px">${sub}</p></div><button class="btn light" style="width:auto;height:40px;padding:0 16px;font-size:14px" data-a="plans">${c || m ? "Plans" : "Buy"}</button></section>`;
  }
  function schedule() {
    const seg = `<div class="seg"><button class="${S.seg === "classes" ? "on" : ""}" data-a="seg" data-v="classes">Classes</button><button class="${S.seg === "teachers" ? "on" : ""}" data-a="seg" data-v="teachers">Teachers</button></div>`;
    if (S.seg === "teachers") return seg + teachersRank(false);
    const n = istNow();
    const days = [...Array(7)].map((_, i) => { const d = new Date(n.getTime() + i * day); return { i, dow: d.getUTCDay(), date: d.getUTCDate(), name: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d.getUTCDay()] }; });
    const d = days[S.day];
    const slots = DB.slots.filter((s) => live(TT(s.tc)) && s.days.includes(d.dow) && (S.style === "All" || s.subj === S.style)).sort((a, b) => a.h - b.h);
    const body = slots.length ? slots.map((s) => {
      if (skipped(s.id, dateOf(S.day))) return `<article class="card cls past"><div class="top"><span class="tm">${local(startOf(S.day, s.h))}<small>${istLabel(s.h)}</small></span><div><div class="t">${esc(s.t)}</div><p class="sub">Cancelled for this day. Anyone booked got their coin or class back.</p></div></div></article>`;
      const subT = subOf(s.id, dateOf(S.day)), t = TT(subT || s.tc), at = startOf(S.day, s.h), k = bkey(s.id, S.day), b = isBooked(k), past = at.getTime() + s.len * 60e3 < Date.now(), on = !past && at <= Date.now(), br = rankOf(t, s.subj);
      return `<article class="card cls ${past ? "past" : ""}"><div class="top"><span class="tm">${local(at)}<small>${istLabel(s.h)}</small></span>
        <div><div class="t">${esc(s.t)}</div><div class="meta"><span class="pill soft">${s.lvl}</span><span class="pill line">${s.len} min</span>${on ? '<span class="pill clay"><span class="dot"></span>Live</span>' : ""}</div>
        <div class="who">${tlink(t.id, `${av(t)}<span>${esc(t.name)}${t.hariom ? " · Hariom" : ""}${subT ? ' <span class="badge mute">Covering</span>' : ""}<br><small>${stars(overall(t).a, 12)} #${br || 1} in ${s.subj}</small></span>`)}</div></div></div>
        <div class="foot"><span class="spots">${past ? "Ended" : `<span>${seats(s.id, S.day)} of ${s.cap} spots left · ${b ? "booked" : costLabel(k)}</span><i style="--f:${Math.round((1 - seats(s.id, S.day) / s.cap) * 100)}%"></i>`}</span>${past ? "" : `<button class="btn book ${b ? "booked" : ""}" data-a="book" data-k="${k}" data-at="${at.getTime()}" data-len="${s.len}" data-t="${t.id}" data-n="${esc(s.t)}">${b ? ic("check", 18, 2.2) + "Booked" : "Book"}</button>`}</div></article>`;
    }).join("") : `<div class="empty">${astha(d.dow === 0 ? "sleep" : "calendar", "float")}<b>No live classes ${d.dow === 0 ? "on Sundays" : "for this filter"}</b><p class="sub">${d.dow === 0 ? "Rest is part of the practice. Replays are open all day." : "Try another style or day."}</p></div>`;
    return `${seg}<div class="week">${days.map((x) => `<button class="wd ${x.i === S.day ? "on" : ""}" data-a="day" data-v="${x.i}">${x.name}<b>${x.date}</b></button>`).join("")}</div>
      <div class="chips">${["All", ...SUBJECTS].map((s) => `<button class="chip ${S.style === s ? "on" : ""}" data-a="style" data-v="${s}">${s}</button>`).join("")}</div>
      <p class="tz">Times in your time zone (${myTz()}), India time below.</p><div class="list">${body}</div><p class="proto">Sample timetable</p>`;
  }
  function teachersRank(admin) {
    const list = ranking(S.rsubj);
    return `<div class="chips">${SUBJECTS.map((s) => `<button class="chip ${S.rsubj === s ? "on" : ""}" data-a="rsubj" data-v="${s}">${s}</button>`).join("")}</div>
      <p class="tz">Ranked by student reviews and reliability. Hariom Yoga Vidya School faculty are marked.</p>
      <div class="list">${list.map((t, k) => { const st = stat(t, S.rsubj); return `<button class="card rk" data-a="${admin ? "tadmin" : "tprof"}" data-t="${t.id}"><span class="no ${k < 3 ? "top" : ""}">${k + 1}</span>${av(t)}<span><div class="t">${esc(t.name)}</div><div class="sub">${stars(st.a, 12)} ${st.a ? st.a.toFixed(2) : "New"} · ${st.n} reviews</div><span class="tags" style="margin-top:6px">${t.hariom ? '<span class="badge hariom">Hariom faculty</span>' : ""}${t.video ? `<span class="badge mute">${ic("play", 12, 2.4)} Intro video</span>` : ""}</span></span><span class="sc">${admin ? score(t, S.rsubj) : reliability(t) + "%"}<small>${admin ? "score" : "reliable"}</small></span></button>`; }).join("") || `<div class="empty"><p class="sub">No approved teachers in ${S.rsubj} yet.</p></div>`}</div>`;
  }
  function replays() {
    if (!me().replays) return `<section class="card" style="display:grid;gap:12px;text-align:center">${astha("cobra", "float", "width:170px;margin:0 auto")}<b class="h2">Replays are an add-on</b><p class="sub">Watch any live class again for 7 days: missed classes, or the sequence you want to repeat.</p><button class="btn" data-a="checkout" data-v="replay">Add replays · ${money(priceIn(DB.plans.replay, curOf()), curOf())} a month</button></section>`;
    return `<p class="sub">Missed a class? Every live class is here for 7 days.</p>
    <div class="list">${REPLAYS.map((r, i) => { const t = TT(r.tc); return `<button class="card rp" data-a="replay" data-v="${i}"><span class="th">${t.photo ? `<img src="${t.photo}" alt="">` : ""}<span class="pl">${ic("play", 26, 2)}</span><span class="du">${r.len} min</span></span><span><div class="t">${r.t}</div><div class="sub">${t.name}</div><div class="sub" style="font-size:12px;margin-top:4px">${r.ago === 1 ? "Yesterday" : `${r.ago} days ago`} · ${r.left} days left</div></span></button>`; }).join("")}</div>`;
  }
  // ---------- Library tab: Courses | Replays
  function library() {
    const owns = LIB.some((c) => myCourse(me(), c.id)), tab = S.lseg || (owns ? "mine" : "courses");
    const seg = `<div class="seg">${[["mine", "My learning"], ["courses", "Courses"], ["replays", "Replays"]].map(([k, l]) => `<button class="${tab === k ? "on" : ""}" data-a="lseg" data-v="${k}">${l}</button>`).join("")}</div>`;
    if (tab === "replays") return seg + replays();
    if (tab === "mine") return seg + learnDash();
    const u = me(), cur = curOf(), mine = LIB.filter((c) => myCourse(u, c.id)), fil = S.lfil || "all";
    const list = LIB.filter((c) => fil === "all" || c.type === fil);
    const mineHtml = "" && mine.length ? `<p class="sec">Continue learning</p><div class="mylib">${mine.map((c) => { const pct = coursePct(u, c), t = TT(c.cover), m = myCourse(u, c.id);
      return `<button class="mycourse" data-a="course" data-v="${c.id}"><img src="${t.photo}" alt=""><span class="grow"><b>${esc(c.title)}</b><span class="sub">${m.cert ? "Certificate earned" : pct === 100 ? "All lessons done" : `Next: ${esc(nextLesson(u, c).title)}`}</span><span class="meter"><i style="width:${pct}%"></i></span></span><span class="pctn">${pct}%</span></button>`; }).join("")}</div>` : "";
    return seg + mineHtml + `<p class="sec">Recorded courses</p>
      <div class="chips">${[["all", "All"], ["ttc", "Teacher training"], ["single", "Single subjects"]].map(([k, l]) => `<button class="chip ${fil === k ? "on" : ""}" data-a="lfil" data-v="${k}">${l}</button>`).join("")}</div>
      <div class="ccards">${list.map((c) => { const t = TT(c.cover), owned = myCourse(u, c.id), n = lessonsOf(c).length;
        return `<button class="ccard" data-a="course" data-v="${c.id}"><span class="cimg"><img src="${t.photo}" alt="">${forYou(u).includes(c.id) ? '<span class="fyou">For you</span>' : ""}<span class="ctag">${c.type === "ttc" ? `${c.hours} hours · teacher training` : allTimed(lessonsOf(c)) ? hm2(courseMins(c)) : `${n} lessons`}</span></span>
          <span class="cbody"><b>${esc(c.title)}</b><span class="sub">${esc(c.sub)}</span>
          <span class="cmeta"><span class="avs">${c.teachers.slice(0, 4).map((id) => av(TT(id), "", "width:24px;height:24px")).join("")}</span>${n} lessons</span>
          <span class="cfoot">${owned ? `<span class="badge ok">${owned.cert ? "Certificate earned" : `Yours · ${coursePct(u, c)}%`}</span>` : `<b>${money(priceIn(c.basic, cur), cur)}</b>`}${c.full ? `<span class="badge mute">${ic("award", 13, 2)} Certificate available</span>` : ""}</span></span></button>`; }).join("")}</div>
      <p class="proto">Sample courses and prices</p>`;
  }
  // ---------- learning dashboard
  const isoDay = (t) => new Date(t).toISOString().slice(0, 10);
  function learnStats(u) {
    const L = (u.learn = u.learn || { days: {}, goal: 120 }), days = L.days || {};
    const wk = [...Array(7)].map((_, i) => isoDay(Date.now() - (6 - i) * day)), weekSec = wk.reduce((a, d) => a + (days[d] || 0), 0);
    let streak = 0; for (let i = 0; i < 400; i++) { const d = isoDay(Date.now() - i * day); if (days[d]) streak++; else if (i > 0) break; }
    const total = Object.values(days).reduce((a, x) => a + x, 0), owned = LIB.filter((c) => myCourse(u, c.id));
    return { wk, days, weekMin: Math.round(weekSec / 60), goal: L.goal || 120, streak, totalH: total / 3600, lessons: owned.reduce((a, c) => a + myCourse(u, c.id).done.length, 0), certs: owned.filter((c) => myCourse(u, c.id).cert), owned };
  }
  function learnDash() {
    const u = me(), st = learnStats(u);
    if (!st.owned.length) return `<div class="empty">${astha("scroll", "float")}<b>Nothing here yet</b><p class="sub">Courses you buy appear here, with your progress, notes and certificates.</p><button class="btn sage" data-a="lseg" data-v="courses" style="margin-top:10px">Browse courses</button></div>`;
    const pct = Math.min(100, Math.round((st.weekMin / st.goal) * 100)), R = 34, C = 2 * Math.PI * R;
    const ring = `<svg viewBox="0 0 84 84" width="84" height="84" aria-hidden="true"><circle cx="42" cy="42" r="${R}" fill="none" stroke="color-mix(in srgb, var(--surface) 25%, transparent)" stroke-width="9"/><circle cx="42" cy="42" r="${R}" fill="none" stroke="var(--surface)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * pct) / 100} ${C}" transform="rotate(-90 42 42)"/></svg>`;
    const maxD = Math.max(1, ...st.wk.map((d) => st.days[d] || 0));
    return `<section class="card sage ldash"><div class="row" style="gap:16px"><div class="ringw">${ring}<b>${pct}%</b></div><div class="grow"><p class="sub">This week</p><b style="font-size:24px">${st.weekMin} of ${st.goal} min</b><p class="sub">Weekly goal · <button class="link" style="color:inherit" data-a="lgoal">change</button></p></div></div>
        <div class="wkbars">${st.wk.map((d) => `<span><i style="height:${Math.round(((st.days[d] || 0) / maxD) * 100)}%"></i><small>${"SMTWTFS"[new Date(d + "T12:00:00Z").getUTCDay()]}</small></span>`).join("")}</div></section>
      <div class="kpis"><div class="kpi"><b>${st.streak}</b><span>day learning streak</span></div><div class="kpi"><b>${st.totalH.toFixed(1)} h</b><span>watched</span></div><div class="kpi"><b>${st.lessons}</b><span>lessons done</span></div><div class="kpi"><b>${st.certs.length}</b><span>certificate${st.certs.length === 1 ? "" : "s"}</span></div></div>
      <p class="sec">Continue learning</p><div class="mylib">${st.owned.map((c) => { const pct2 = coursePct(u, c), m = myCourse(u, c.id), nl = nextLesson(u, c);
        return `<div class="mycourse"><img src="${TT(c.cover).photo}" alt=""><button class="grow" style="text-align:left" data-a="course" data-v="${c.id}"><b>${esc(c.title)}</b><span class="sub">${m.cert ? "Certificate earned" : pct2 === 100 ? "All lessons done" : `Next: ${esc(nl.title)}`}</span><span class="meter"><i style="width:${pct2}%"></i></span><span class="hint">${m.done.length} of ${lessonsOf(c).length} lessons completed</span></button><button class="btn sm rsr ${pct2 === 100 ? "ghost" : ""}" data-a="lesson" data-v="${nl.id}">${ic(pct2 === 100 ? "rew" : "play", 15, 2.4)}${pct2 === 100 ? "Review" : m.done.length || Object.keys(m.watch || {}).length ? "Resume" : "Start"}</button></div>`; }).join("")}</div>
      ${st.certs.length ? `<p class="sec">Certificates</p><div class="mylib">${st.certs.map((c) => `<button class="certbtn" data-a="showcert" data-v="${c.id}">${astha("yes", "", "width:54px;flex:none")}<span class="grow"><b>${esc(c.title)}</b><span class="sub">No. ${myCourse(u, c.id).cert.no}</span></span>${ic("chev", 18)}</button>`).join("")}</div>` : ""}
      <p class="sec">Your notes</p>${(() => { const notes = st.owned.flatMap((c) => Object.entries(myCourse(u, c.id).notes || {}).map(([lid, t]) => ({ c, l: lessonsOf(c).find((x) => x.id === lid), t }))).filter((x) => x.l && x.t.trim()); return notes.length ? `<section class="card menu">${notes.slice(0, 6).map((x) => `<button class="qrow" style="grid-template-columns:1fr auto" data-a="lesson" data-v="${x.l.id}"><span><div class="t">${esc(x.l.title)}</div><div class="sub">${esc(x.t.slice(0, 90))}</div></span>${ic("chev", 18)}</button>`).join("")}</section>` : '<p class="hint" style="margin:0 2px">Notes you write under a lesson show up here.</p>'; })()}
      <p class="proto">Demo lessons use the school's YouTube lectures</p>`;
  }
  // ---------- course page
  function coursePage() {
    const c = course(S.cid), u = me(), cur = curOf(), m = myCourse(u, c.id), ls = lessonsOf(c), t = TT(c.cover);
    const tier = S.ctier && (S.ctier === "basic" || c.full) ? S.ctier : c.full ? "full" : "basic";
    const opts = !m ? `<p class="sec">Choose how you learn</p>${[["basic", "Course only", c.basic, ["All video lessons, yours to keep", "Progress tracking and resume", "Learn at your own pace"]], ...(c.full ? [["full", "Course + certificate", c.full, ["Everything in the course", "Quiz after each module", "Final practical, reviewed by a teacher", "Certificate with a number anyone can verify"]]] : [])].map(([k, name, pr, inc]) => `<button class="pcard ${tier === k ? "on" : ""}" data-a="ctier" data-v="${k}"><span class="ph"><b>${name}</b>${k === "full" ? '<span class="badge hariom">Most complete</span>' : ""}<span class="tick">${tier === k ? ic("check", 16, 3) : ""}</span></span><span class="pp"><b>${money(priceIn(pr, cur), cur)}</b><span>one time</span></span><span class="inc">${inc.map((x) => `<span>${ic("check", 15, 2.6)}${x}</span>`).join("")}</span></button>`).join("")}${c.full ? "" : '<p class="hint">This course has no certificate.</p>'}` : "";
    const pct = m ? coursePct(u, c) : 0, nl = nextLesson(u, c);
    const progress = m ? `<section class="card" style="display:grid;gap:10px"><div class="row"><b class="grow">Your progress</b><span class="sub">${m.done.length} of ${ls.length} lessons</span></div><div class="meter"><i style="width:${pct}%"></i></div></section>${certCard(u, c, m)}` : "";
    const mods = c.mods.map(([name], mi) => { const lm = ls.filter((l) => l.mi === mi), dn = m ? lm.filter((l) => m.done.includes(l.id)).length : 0;
      return `<details class="mod" ${mi === (m ? nl.mi : 0) ? "open" : ""}><summary><span class="grow"><b>${mi + 1}. ${esc(name)}</b><span class="sub">${lm.length} lessons${allTimed(lm) ? ` · ${hm2(lm.reduce((a, l) => a + l.mins, 0))}` : ""}${m ? ` · ${dn} done` : ""}</span></span>${ic("chev", 18)}</summary>
        ${lm.map((l) => { const ok = m || l.preview, d = m && m.done.includes(l.id); return `<button class="lrow ${ok ? "" : "locked"}" ${ok ? `data-a="lesson" data-v="${l.id}"` : 'data-a="toast" data-m="Buy the course to open every lesson"'}><span class="lst ${d ? "done" : ""}">${d ? ic("check", 14, 3) : ok ? ic("play", 13, 2.4) : ic("lock", 14, 2)}</span><span class="grow">${esc(l.title)}${l.preview && !m ? ' <span class="badge ok">Free preview</span>' : ""}</span><span class="sub">${l.mins ? `${l.mins} min` : ""}</span></button>`; }).join("")}
        ${m && m.tier === "full" ? `<button class="lrow" data-a="quiz" data-v="${mi}"><span class="lst ${m.quiz[mi] ? "done" : ""}">${m.quiz[mi] ? ic("check", 14, 3) : ic("award", 14, 2)}</span><span class="grow">Module quiz</span><span class="sub">${m.quiz[mi] ? "Passed" : "1 question"}</span></button>` : ""}</details>`; }).join("");
    const bar = m ? `<div class="paybar"><span class="grow"><b style="font-size:16px">${pct === 100 ? "All lessons done" : "Up next"}</b><span>${pct === 100 ? "Start again from lesson 1" : esc(nl.title)}</span></span><button class="btn" data-a="lesson" data-v="${nl.id}">${pct === 100 ? "Review" : m.done.length ? "Resume" : "Start"}</button></div>`
      : `<div class="paybar"><span class="grow"><b>${money(priceIn(tier === "full" ? c.full : c.basic, cur), cur)}</b><span>${tier === "full" ? "Course + certificate" : "Course only"}</span></span><button class="btn" data-a="checkout" data-v="course:${c.id}:${tier}">Buy course</button></div>`;
    return `<div class="full page course"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="chero"><img src="${t.photo}" alt=""><span class="ctag">${c.type === "ttc" ? `${c.hours} hours · teacher training` : "Single subject"}</span></div>
      <b class="pt">${esc(c.title)}</b><p class="sub" style="margin-top:-8px">${esc(c.sub)}${c.hours ? " Training hours include video lessons, guided self-practice, reading and assignments." : ""}</p>
      <div class="meta">${c.hours ? `<span class="pill soft">${c.hours} training hours</span>` : ""}<span class="pill ${c.hours ? "line" : "soft"}">${ls.length} lessons</span>${allTimed(ls) ? `<span class="pill line">${hm2(courseMins(c))} of video</span>` : ""}${c.full ? `<span class="pill line">${ic("award", 14, 2)} Certificate</span>` : ""}</div>
      <div class="teachers">${c.teachers.map((id) => tlink(id, `${av(TT(id), "", "width:34px;height:34px")}<span class="sub">${esc(TT(id).name)}</span>`)).join("")}</div>
      ${progress}${opts}
      <p class="sec">What you'll learn</p><section class="card inc2">${c.learn.map((x) => `<span>${ic("check", 15, 2.6)}${esc(x)}</span>`).join("")}</section>
      <p class="sec">Curriculum</p><div class="mods">${mods}</div>
      <p class="proto">Sample course · lessons play in the real build</p>${bar}</div>`;
  }
  function certCard(u, c, m) {
    if (!c.full) return "";
    if (m.tier !== "full") return `<section class="nudge">${astha("scroll", "", "width:54px;flex:none")}<span class="grow"><b>Add the certificate</b><span>Quizzes, a reviewed practical and a verifiable certificate.</span></span><button class="chip on" data-a="checkout" data-v="course:${c.id}:upgrade">${money(priceIn(itemOf(`course:${c.id}:upgrade`), curOf()), curOf())}</button></section>`;
    if (m.cert) return `<button class="certbtn" data-a="showcert" data-v="${c.id}">${astha("yes", "", "width:64px;flex:none")}<span class="grow"><b>Certificate earned</b><span class="sub">No. ${m.cert.no} · tap to view</span></span>${ic("chev", 18)}</button>`;
    const ls = lessonsOf(c), q = c.mods.filter((_, i) => m.quiz[i]).length, pr = m.practical;
    const step = (ok, t, d, extra = "") => `<div class="cstep ${ok ? "ok" : ""}"><span class="lst ${ok ? "done" : ""}">${ok ? ic("check", 14, 3) : ""}</span><span class="grow"><b>${t}</b><span class="sub">${d}</span></span>${extra}</div>`;
    const allL = m.done.length === ls.length, allQ = q === c.mods.length;
    return `<section class="card" style="display:grid;gap:4px"><b>Your certificate</b>
      ${step(allL, "Finish every lesson", `${m.done.length} of ${ls.length}`)}${step(allQ, "Pass the module quizzes", `${q} of ${c.mods.length}`)}
      ${step(pr && pr.status === "ok", "Send your practical", pr ? (pr.status === "review" ? "Sent: a teacher is reviewing it" : pr.status === "redo" ? "Please record it again" : "Approved") : "A 5-minute video of you teaching one pose", allL && allQ && (!pr || pr.status === "redo") ? `<label class="chip on" style="display:inline-flex;align-items:center">Upload<input type="file" accept="video/*" data-file="practical" hidden></label>` : "")}
      ${step(false, "Get your certificate", "Issued as soon as the practical is approved")}</section>`;
  }
  // ---------- lesson player
  function lessonPage() {
    const [cid] = S.lid.split("-"), c = course(cid), u = me(), m = myCourse(u, c.id), ls = lessonsOf(c), k = ls.findIndex((l) => l.id === S.lid), l = ls[k], t = TT(c.teachers[l.mi % c.teachers.length] || c.cover), done = m && m.done.includes(l.id);
    const next = ls[k + 1], endOfMod = !next || next.mi !== l.mi, quizDue = m && m.tier === "full" && endOfMod && !m.quiz[l.mi];
    const playable = (x) => !!m || x.preview, w = watchOf(m, l.id), lp = watchPct(m, l.id), pct = m ? coursePct(u, c) : 0;
    const st = YP.lid === l.id ? YP : { playing: false, buffering: false, err: false, cur: w.pos || 0, dur: w.dur || 0, buf: 0 };
    const vcls = ["vplayer", st.playing ? "playing" : "", st.buffering ? "buffering" : "", st.err ? "err" : "", YP.hide && st.playing ? "hidectl" : "", YP.menu ? "menuopen" : "", S.vfull ? "vfixed" : ""].join(" ");
    const pr = st.dur ? (st.cur / st.dur) * 100 : 0;
    const player = `<div class="${vcls}" data-vp tabindex="0" oncontextmenu="return false">
        <div class="ytbox" data-keep="${l.id}" ${l.mid ? `data-real="${l.mid}"` : `data-vid="${videoFor(c, l)}"`}></div>
        <div class="vtap" data-vtap></div>
        <div class="vtitle">${esc(l.title)}</div>
        <button class="vbig" data-a="vplay" aria-label="Play"><span>${ic("play", 30, 2.2)}</span></button>
        <div class="vspin" aria-hidden="true"></div>
        <div class="verr"><b class="verrt">${esc(YP.errMsg || "This video couldn't be loaded.")}</b><span class="row" style="gap:8px"><button class="btn sm" data-a="vretry">Retry</button>${l.mid ? '<button class="btn sm ghost light" data-a="sheet" data-v="vcode">Video code</button>' : ""}</span></div>
        <span class="wmark" aria-hidden="true">${esc(u.email)}<br>${new Date().toLocaleDateString()}</span>
        <div class="vctl">
          <div class="vscrub" data-scrub role="slider" aria-label="Seek" tabindex="0"><div class="vtrack"><i class="vbuf" style="width:${(st.buf || 0) * 100}%"></i><i class="vplayed" style="width:${pr}%"><b></b></i></div><span class="vtip"></span></div>
          <div class="vrow"><button data-a="vplay" class="vpp" aria-label="${st.playing ? "Pause" : "Play"}">${ic(st.playing ? "pause" : "play", 20, 2.4)}</button>
            <button data-a="vback" aria-label="Back 10 seconds">${ic("rew", 18, 2)}</button><button data-a="vfwd" aria-label="Forward 10 seconds">${ic("fwd", 18, 2)}</button>
            <button data-a="vmute" class="vmuteb" aria-label="${YP.muted ? "Unmute" : "Mute"}">${ic(YP.muted ? "mute" : "vol", 19, 2)}</button>
            <span class="vtime">${fmtT(st.cur)} / ${fmtT(st.dur)}</span><span class="grow"></span>
            <button data-a="vmenu" class="vsp" aria-label="Playback speed">${ic("gauge", 16, 2)}${YP.speed}x</button>
            <button data-a="vfull" aria-label="Full screen">${ic(S.vfull || YP.fs ? "fsx" : "fs", 18, 2)}</button></div>
        </div>
        <div class="vmenu" role="menu">${[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((r) => `<button role="menuitemradio" aria-checked="${YP.speed === r}" data-a="vrate" data-v="${r}" class="${YP.speed === r ? "on" : ""}">${r === 1 ? "Normal" : `${r}x`}</button>`).join("")}</div>
      </div>`;
    const info = `<section class="card linfo"><div class="row" style="align-items:flex-start;gap:12px"><span class="grow"><b class="lt">${esc(l.title)}</b><span class="sub">${esc(c.title)} · ${esc(t.name)}</span></span>
        ${m ? (done ? `<span class="badge ok">${ic("check", 13, 3)} Completed</span>` : "") : ""}</div>
        ${m && !done ? (w.dur ? `<div class="lprog"><div class="meter"><i style="width:${lp}%"></i></div><b>${lp}%</b></div><span class="hint">Watch ${Math.round(COMPLETE_RATIO * 100)}% to complete this lesson</span>` : `<button class="btn sm sage" data-a="ldone" data-v="${l.id}">Mark as complete</button>`) : ""}
        <p class="sub">Practise along with ${esc(t.name.replace(/^Yogi(ni)? /, ""))}. ${esc(l.mod)}, lesson ${k + 1} of ${ls.length}.</p>
        ${quizDue && done ? `<button class="btn" data-a="quiz" data-v="${l.mi}">Take the module quiz</button>` : ""}</section>`;
    const content = `<section class="card ccontent"><b>Course content</b>${m ? `<div class="lprog"><div class="meter"><i style="width:${pct}%"></i></div><b>${pct}%</b></div><span class="hint">${m.done.length} of ${ls.length} lessons completed</span>` : ""}
        <div class="cmods">${c.mods.map(([name], mi) => { const lm = ls.filter((x) => x.mi === mi);
          return `<details class="cmod" ${mi === l.mi ? "open" : ""}><summary><b>${mi + 1}. ${esc(name)}</b>${ic("chev", 16)}</summary>${lm.map((x) => { const cur = x.id === l.id, d = m && m.done.includes(x.id), ok = playable(x), wp = m && !d ? watchPct(m, x.id) : 0, du = watchOf(m, x.id).dur;
            return `<button class="clrow ${cur ? "cur" : ""} ${ok ? "" : "locked"}" ${ok ? `data-a="lesson" data-v="${x.id}"` : "disabled"}><span class="ci">${d ? ic("check", 14, 3) : !ok ? ic("lock", 13, 2) : cur ? ic("play", 13, 2.4) : ""}</span><span class="grow">${esc(x.title)}${wp > 0 ? `<i class="cbar"><i style="width:${wp}%"></i></i>` : ""}</span><span class="sub">${du ? fmtT(du) : x.mins ? `${x.mins} min` : ""}</span></button>`; }).join("")}</details>`; }).join("")}</div></section>`;
    return `<div class="full page lesson study"><button class="back2" data-a="course" data-v="${c.id}">${ic("back", 20, 2)}<span>${esc(c.title)}</span></button>
      ${!m ? `<div class="nudge" style="padding:10px 12px"><span class="grow"><b>You're watching a free preview</b><span>Buy the course to open all ${ls.length} lessons.</span></span><button class="chip on" data-a="course" data-v="${c.id}">Enroll</button></div>` : ""}
      <div class="studygrid"><div class="studymain">${player}${info}</div>
        ${m ? `<section class="card form studynotes"><b>My notes</b><textarea class="inp area" data-f="note" placeholder="Write what you want to remember from this lesson…" style="min-height:80px">${esc(S.f.note ?? (m.notes || {})[l.id] ?? "")}</textarea><button class="btn ghost sm" data-a="savenote" data-v="${l.id}">Save note</button></section>` : ""}
      <aside class="studyside">${content}</aside></div>
      <p class="proto">${l.mid ? "Streamed securely from the school's video library" : "Demo video from the school's YouTube channel"} · player and study area follow hariomonlineyogaclasses.com</p></div>`;
  }
  const quizSheet = () => { const mi = Number(S.qmod), [q, opts] = QUIZ[mi % QUIZ.length]; return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><span class="roletag">Module ${mi + 1} quiz</span><b style="font-size:19px">${esc(q)}</b>
    ${opts.map((o, i) => `<button class="opt ${S.qans === i ? "on" : ""}" data-a="qans" data-v="${i}"><span>${esc(o)}</span><span class="rd"></span></button>`).join("")}${S.err ? `<div class="oops">${astha("oops", "pop", "width:64px;flex:none")}<p class="err">${esc(S.err)}</p></div>` : ""}<button class="btn" data-a="qsend">Check answer</button><p class="proto">Sample question</p></div></div>`; };
  function certView() {
    const c = course(S.cid), u = me(), m = myCourse(u, c.id);
    return `<div class="full page" style="text-align:center"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="certpaper"><span class="roletag">Yogenza · Hariom Yoga Vidya School</span><b class="ct">Certificate of completion</b><span class="sub">This certifies that</span><b class="cn">${esc(u.name)}</b><span class="sub">has completed</span><b>${esc(c.title)}</b><span class="sub">${lessonsOf(c).length} lessons${c.hours ? ` · ${c.hours} hours` : ""}</span>
        ${astha("glow", "", "width:110px;margin:4px auto")}<span class="hint">Certificate no. ${m.cert.no} · issued ${fmtDate(m.cert.at)}</span></div>
      <p class="hint">Sample certificate. In the real build it downloads as a PDF and anyone can check the number online.</p><button class="btn sage" data-a="course" data-v="${c.id}">Back to the course</button></div>`;
  }

  // ---------- admin: practicals waiting for review
  const certQueue = () => DB.users.flatMap((x) => Object.entries(x.courses || {}).filter(([, m]) => m.practical && m.practical.status === "review").map(([cid, m]) => ({ u: x, c: course(cid), m }))).filter((r) => r.c);
  function progress() {
    const lit = 3, R = 112, C = 125;
    const arcs = LIMBS.map((_, i) => { const a0 = ((i * 45 - 90 + 3) * Math.PI) / 180, a1 = (((i + 1) * 45 - 90 - 3) * Math.PI) / 180, p = (a) => `${C + R * Math.cos(a)} ${C + R * Math.sin(a)}`; return `<path d="M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}" stroke="${i < lit ? "#4A6356" : "#E5DFD7"}" stroke-width="14" fill="none" stroke-linecap="round"/>`; }).join("");
    const heat = [...Array(28)].map((_, i) => `<i class="l${i > 13 ? 3 : [0, 1, 2, 0, 3, 1, 0, 2, 2, 0, 1, 3, 0, 1][i]}"></i>`).join("");
    return `<section class="card limbs"><div class="wheel"><svg viewBox="0 0 250 250">${arcs}</svg>${astha(lit >= 8 ? "glow" : "lotus", "breathe")}</div><b class="h2">3 of 8 limbs lit</b><p class="sub" style="text-align:center;max-width:290px">Eight arms, the eight limbs of yoga. Each one lights up as your practice grows.</p>
      <div class="lgrid">${LIMBS.map(([n, d], i) => `<div class="limb ${i < lit ? "on" : ""}"><i>${i < lit ? "✓" : i + 1}</i><span>${n}<small>${d}</small></span></div>`).join("")}</div></section>
    <div class="stats"><div class="stat"><b>${S.streak}</b><span>Day streak</span></div><div class="stat"><b>23</b><span>Live classes</span></div><div class="stat"><b>19 h</b><span>Practice</span></div></div>
    <section class="card"><div class="row"><b class="grow">Last 4 weeks</b><span class="sub">Darker = longer practice</span></div><div class="heat">${heat}</div></section>`;
  }
  const row = (icn, t, s, attr = "") => `<button class="item" ${attr}><span class="di">${ic(icn, 20)}</span><span><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">${ic("chev", 20)}</span></button>`;
  const notifySum = (u) => { const p = prefs(u), on = [p.r24 && "24 h", p.r15 && "15 min"].filter(Boolean); return on.length ? `Reminders ${on.join(" and ")} before` : "Reminders off"; };
  function meS() {
    const u = me(); const mine = DB.reviews.filter((r) => r.uid === u.id).length; const reps = DB.complaints.filter((c) => c.uid === u.id).length;
    return `<section class="card row"><span class="av lg ini">${ini(u.name)}</span><div><b style="font-size:18px">${esc(u.name)}</b><p class="sub">${esc(u.email)}${u.provider === "google" ? " · Google" : ""}</p></div></section>
    ${walletCard()}
    ${u.parent ? `<p class="sub">Parent: ${esc(u.parent.name)} gets a copy of bookings and receipts.</p>` : ""}
    <section class="card"><b>Receipts</b>${sales().filter((x) => x.uid === u.id).sort((a, b) => b.at - a.at).map((x) => `<div class="rev"><div class="row"><span class="grow">${x.item === "replay" ? "Replays add-on" : itemOf(x.item).name}</span><b>${money(x.amount, x.cur || "INR")}</b></div><span class="hint">${fmtDate(x.at)} · ${x.ref} · test payment</span></div>`).join("") || '<p class="sub" style="margin-top:6px">Nothing bought yet.</p>'}</section>
    <section class="card menu">${srow("me", "Edit profile", u.parent ? "Name and parent's details" : "Your name", "profile")}${row("cal", "My bookings", `${Object.keys(bookings(u)).length} booked`, 'data-a="tab" data-v="schedule"')}${srow("star", "My reviews and reports", `${mine} reviews · ${reps} reports`, "myrev")}</section>
    <section class="card menu">${srow("leaf", "My practice", u.profile ? `${u.profile.k} a day · ${({ 2: "1–2", 4: "3–4", 6: "5–6" })[u.profile.dpw]} days a week` : "Answer 5 quick questions", "practice")}${srow("bell", "Notifications", notifySum(u), "notify")}${srow("eye", "Appearance", ({ system: "System", light: "Light", dark: "Dark" })[lsGet("yz-appearance") || "light"], "appearance")}${srow("globe", "Time zone", myTz(), "tz")}${srow("shield", "Account and password", u.provider === "google" ? "Google sign-in" : "Email and password", "account")}</section>
    <section class="card menu">${lrow("help", "Help on WhatsApp", `${HELP_WA} · in English`, WA_LINK)}${lrow("leaf", "Come to Rishikesh", "Trainings and retreats at Hariom Yoga Vidya School", "https://hariomyogavidyaschool.com/")}${srow("file", "Terms and privacy", "", "legal")}${row("play", "Replay the app tour", "", 'data-a="retour"')}</section>
    <button class="btn ghost" data-a="signout">${ic("out", 20)}Sign out</button><p class="proto">Test version · sample data</p>`;
  }
  // Add-ons (owner, 2026-12-05: sell new features as add-ons). Only Replays is built; the others take sign-ups first.
  const ADDONS = [
    { id: "replay", icon: "replay", name: "Replays", text: "Watch any live class again for 7 days. Missed one, or want to repeat the sequence.", per: "a month", ready: true },
    { id: "captions", icon: "captions", name: "Live translation", text: "Your teacher's words as live captions in your language: Spanish, Portuguese, French, German, Hindi.", per: "a month", INR: 249, USD: 3 },
    { id: "private", icon: "spark", name: "1:1 with a teacher", text: "A private 30-minute session to check your postures and build your own practice.", per: "a session", INR: 999, USD: 15 },
  ];
  const upTo = (x) => `Up to ${x.perDay} live class${x.perDay > 1 ? "es" : ""} a day, Monday to Saturday`;
  const INCLUDED = {
    pack: (x) => ["1 coin = 1 live class, any teacher", `Use within ${x.days} days`, "Cancel up to 4 hours before: coin back", "One screen, whole family"],
    week: (x) => [upTo(x), "Any teacher, any class", "Extra classes or Sundays: 1 coin each", "One screen, whole family"],
    month: (x) => [upTo(x), "Any teacher, any class", "Lower price per class than weekly", "Extra classes or Sundays: 1 coin each"],
    year: (x) => [upTo(x), "12 months for the price of 11", "Extra classes or Sundays: 1 coin each", "One screen, whole family"],
  };
  function plansView() {
    const cur = curOf(), u = me(), c = credits(u), m = monthOn(u), w = wallet(u), tab = S.ptab || "pack";
    const KINDS = { pack: ["pack"], week: ["week"], month: ["month"], custom: [] };
    if (tab === "custom") { const D = S.cD || (u.profile && u.profile.dpw >= 4 ? 6 : 3), K = Math.min(maxPerDay(), S.cK || (u.profile && u.profile.k) || 1); S.cD = D; S.cK = K; S.buy = `custom:${D}:${K}`; }
    const single = perClass(plan("single"), cur), save = (x) => Math.round((1 - perClass(x, cur) / single) * 100);
    const inTab = (k) => DB.plans.list.filter((x) => shown(x) && KINDS[k].includes(x.kind)), list = inTab(tab), maxSave = (k) => Math.max(0, ...inTab(k).map(save));
    const best = list.filter((x) => x.n > 1 && x.kind !== "week").sort((a, b) => perClass(a, cur) - perClass(b, cur))[0];
    const recId = u.profile ? recommend(u.profile, cur).id : null;
    const def = list.find((x) => x.id === recId) || (tab === "month" && list.find((x) => x.id === "m1")) || (tab === "week" && list.find((x) => x.id === "w1")) || best || list[0];
    if (tab !== "custom" && !list.some((x) => x.id === S.buy)) S.buy = def.id;
    const sel = itemOf(S.buy), rec = u.profile ? recommend(u.profile, cur).id : null;
    const card = (x) => { const on = x.id === S.buy, sv = save(x), hl = best && x.id === best.id;
      return `<button class="pcard ${on ? "on" : ""} ${hl ? "hl" : ""}" data-a="pick" data-v="${x.id}" aria-pressed="${on}">
        <span class="ph">${x.kind === "pack" ? `<span class="coinstack">${'<img src="img/coin-s.webp" alt="">'.repeat(Math.min(3, x.n))}</span>` : ""}<b>${x.name.replace(/^(Membership|Weekly|Monthly) · /, "")}</b>${x.id === rec ? '<span class="badge hariom">For you</span>' : hl ? `<span class="badge mute">${tab === "pack" ? "Best value" : "Lowest per class"}</span>` : ""}<span class="tick">${on ? ic("check", 16, 3) : ""}</span></span>
        <span class="pp"><b>${money(priceIn(x, cur), cur)}</b><span>${x.kind === "month" ? "a month" : x.kind === "year" ? "a year" : x.kind === "week" ? "for 7 days" : x.n === 1 ? "one class" : `${x.n} classes`}</span></span>
        <span class="pc">${isPeriodPlan(x) ? "as low as " : ""}${money(perClass(x, cur), cur)} a class${sv > 0 ? `<i class="save">Save ${sv}%</i>` : ""}</span>
        <span class="inc">${INCLUDED[x.kind](x).map((t) => `<span>${ic("check", 15, 2.6)}${t}</span>`).join("")}</span></button>`; };
    const addon = (a) => { const active = a.id === "replay" && u.replays, wait = (u.waitlist || {})[a.id], pr = a.id === "replay" ? DB.plans.replay : a;
      return `<div class="addon"><span class="ai">${ic(a.icon, 22)}</span><span class="grow"><b>${a.name}</b>${a.ready ? "" : ' <span class="badge mute">Coming soon</span>'}<span class="sub">${a.text}</span><span class="ap">${money(priceIn(pr, cur), cur)} ${a.per}</span></span>
        ${active ? '<span class="badge ok">Active</span>' : a.ready ? `<button class="chip on" data-a="checkout" data-v="replay">Add</button>` : wait ? '<span class="badge ok">On the list</span>' : `<button class="chip" data-a="notifyme" data-v="${a.id}">Notify me</button>`}</div>`; };
    return `<div class="full page plans"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="phead"><span class="roletag">Test mode · no real money</span><select class="cursel" data-cur aria-label="Currency">${CURS.map(([cc, sy]) => `<option value="${cc}" ${cc === cur ? "selected" : ""}>${sy} ${cc}</option>`).join("")}</select></div>
      <b class="pt">Choose your practice</b>
      <p class="sub" style="margin-top:-8px">Live classes from Rishikesh with all our teachers. Pay per class with coins, or take a weekly or monthly plan. ${m ? `Your ${memWord(m)} runs until ${fmtDate(m.to)}.` : c ? `You have ${c} coin${c === 1 ? "" : "s"}.` : !w.freeUsed ? "Your first class is free." : ""}</p>
      ${rec && tab !== "custom" ? `<p class="hint forline">${ic("spark", 14, 2)} Recommended for you: <b>${esc(itemOf(rec).name)}</b>, from your answers.</p>` : ""}
      <div class="seg ptog" role="radiogroup">${[["pack", "Coins", ""], ["week", "Weekly", maxSave("week")], ["month", "Monthly", maxSave("month")]].map(([k, l, sv]) => `<button class="${tab === k ? "on" : ""}" data-a="ptab" data-v="${k}" role="radio" aria-checked="${tab === k}">${l}${sv ? ` <span class="savechip">−${sv}%</span>` : ""}</button>`).join("")}</div>
      ${tab === "custom" ? "" : tab === "pack" ? '<p class="hint coinline" style="margin:-4px 2px 0"><img class="coinic" src="img/coin-s.webp" alt="">1 coin = 1 live class with any teacher. Good for now and then, Sundays and extra classes.</p>' : tab === "week" ? '<p class="hint" style="margin:-4px 2px 0">7 days. Join up to your number of classes each day, any teacher, Monday to Saturday. A busy day? Use a coin for more.</p>' : '<p class="hint" style="margin:-4px 2px 0">30 days, the lowest price per class. Join up to your number of classes each day, any teacher, Monday to Saturday.</p>'}
      ${tab === "month" ? (() => { const cr = upgradeCredit(u, plan("m1"), cur); return cr.coins ? `<div class="nudge" style="padding:10px 12px">${astha("ticket", "", "width:44px;flex:none")}<span class="grow"><b>Your coins count</b><span>Unused coins bought in the last 14 days are taken off a monthly plan.</span></span></div>` : ""; })() : ""}
      ${tab === "custom" ? customBuilder(cur) : `<button class="custbtn" data-a="ptab" data-v="custom"><span class="ai">${ic("spark", 22)}</span><span class="grow"><b>Customize my plan</b><span class="sub">Choose how many days and how many classes a day</span></span>${ic("chev", 18)}</button>
      <div class="pcards">${list.map(card).join("")}</div>`}
      <p class="sec">Add-ons</p><div class="addons">${ADDONS.map(addon).join("")}</div>
      <p class="hint">Prices include all taxes and charges: you pay exactly what you see. Every class runs, even with one student. Secure payment by Razorpay.</p>
      <div class="paybar"><span class="grow"><b>${money(priceIn(sel, cur), cur)}</b><span>${esc(sel.name.replace(" · ", ", "))}</span></span><button class="btn" data-a="checkout" data-v="${esc(S.buy)}">Continue</button></div></div>`;
  }
  // Before paying: "make it bigger" + add-ons, like Zomato / Swiggy's "complete your meal" (owner, 2026-12-06). Kept honest on purpose:
  // nothing is pre-ticked or added without a tap (India's 2023 dark-pattern guidelines ban "basket sneaking"), the way past is plain,
  // and every saving shown is real arithmetic.
  const UPSIZE = { single: "c5", c5: "c12", c12: "c30", w1: "w2", w2: "m2", m1: "m2" };
  const cartOf = () => [S.item, ...(S.extras || []).filter((e) => e !== S.item)];
  function upsellBlock(cur, x) {
    const u = me(), up = plan(UPSIZE[S.item]), ex = S.extras || [], out = [];
    if (up && shown(up)) { const diff = priceIn(up, cur) - priceIn(x, cur);
      const why = x.kind === "pack" ? `${up.n - x.n} more coins · ${money(perClass(up, cur), cur)} a class instead of ${money(perClass(x, cur), cur)}` : up.kind === x.kind ? `${up.perDay} classes a day instead of ${x.perDay}` : `30 days instead of 7, ${up.perDay} classes a day · ${money(perClass(up, cur), cur)} a class`;
      out.push(`<div class="upcard big">${x.kind === "pack" ? '<span class="coinstack"><img src="img/coin-s.webp" alt=""><img src="img/coin-s.webp" alt=""><img src="img/coin-s.webp" alt=""></span>' : astha("hand", "", "width:46px;flex:none")}<span class="grow"><b>${x.kind === "pack" ? `Get ${esc(up.name)} instead` : `Upgrade to ${esc(up.name.replace(" · ", ", "))}`}</b><span class="sub">${why}</span></span><button class="chip on" data-a="upsize" data-v="${up.id}">+${money(diff, cur)}</button></div>`); }
    const add = (id, icon, title, text, price) => { const on = ex.includes(id); return `<div class="upcard">${icon}<span class="grow"><b>${title}</b><span class="sub">${text}</span><span class="ap">${money(price, cur)}</span></span><button class="chip ${on ? "" : "on"}" data-a="extra" data-v="${id}" aria-pressed="${on}">${on ? `${ic("check", 14, 3)} Added` : "Add"}</button></div>`; };
    const adds = [];
    if (isPeriodPlan(x) && shown(plan("c5"))) adds.push(add("c5", '<span class="coinstack"><img src="img/coin-s.webp" alt=""></span>', "5 coins for Sundays and busy days", "For a Sunday class or one more class on a busy day", priceIn(plan("c5"), cur)));
    if (!u.replays) adds.push(add("replay", `<span class="ai">${ic("replay", 22)}</span>`, "Replays for a month", "Watch any live class again for 7 days after it", priceIn(DB.plans.replay, cur)));
    if (!out.length && !adds.length) return "";
    return `${out.join("")}${adds.length ? `<p class="sec" style="margin-bottom:-4px">Complete your practice</p>${adds.join("")}` : ""}`;
  }
  function customBuilder(cur) {
    const D = S.cD, K = S.cK, x = customOf(`custom:${D}:${K}`), price = priceIn(x, cur), start = monthOn(me()) ? monthOn(me()).to + 60e3 : Date.now(), end = classDaysEnd(start, D);
    // honest nudge: a fixed plan that gives at least as many classes a day for at least as many days, for less
    const better = DB.plans.list.filter((y) => shown(y) && (y.kind === "week" || y.kind === "month") && y.perDay >= K && (y.kind === "week" ? 6 : 26) >= D && priceIn(y, cur) <= price).sort((a, b) => priceIn(a, cur) - priceIn(b, cur))[0];
    const step = (v, act) => `<button class="stepb" data-a="${act}" data-v="${v}" aria-label="${v < 0 ? "Fewer" : "More"} days">${v < 0 ? "−" : "+"}</button>`;
    return `<div class="cust"><button class="link" data-a="ptab" data-v="${S.ptabPrev || "pack"}">${ic("back", 14, 2)} Back to plans</button><b class="pt" style="font-size:22px">Customize my plan</b>
      <section class="card cq"><b>How many days will you practise?</b><span class="sub">Class days in a row, Monday to Saturday</span>
        <div class="stepper">${step(-1, "cday")}<span class="sv"><b>${D}</b> day${D === 1 ? "" : "s"}</span>${step(1, "cday")}</div>
        <div class="chips">${[[3, "3 days"], [6, "1 week"], [12, "2 weeks"], [18, "3 weeks"], [26, "1 month"]].map(([v, l]) => `<button class="chip ${D === v ? "on" : ""}" data-a="cdayset" data-v="${v}">${l}</button>`).join("")}</div></section>
      <section class="card cq"><b>How many classes a day?</b><span class="sub">Up to ${maxPerDay()}: the most live classes on one day right now</span>${maxPerDay() <= 4 ? `<div class="seg">${Array.from({ length: maxPerDay() }, (_, i) => i + 1).map((k) => `<button class="${K === k ? "on" : ""}" data-a="cclass" data-v="${k}">${k} class${k > 1 ? "es" : ""}</button>`).join("")}</div>` : `<div class="stepper"><button class="stepb" data-a="cclassby" data-v="-1" aria-label="Fewer classes">−</button><span class="sv"><b>${K}</b> a day</span><button class="stepb" data-a="cclassby" data-v="1" aria-label="More classes">+</button></div>`}</section>
      <section class="card csum"><div class="row"><span class="grow"><span class="sub">Your plan</span><b class="cbig">${money(price, cur)}</b></span><span class="cnum"><b>${x.n}</b><span class="sub">classes</span></span></div>
        <div class="crow"><span>${ic("cal", 16)} ${fmtDate(start)} to ${fmtDate(end)}</span><span>${money(price / x.n, cur)} a class</span></div>
        <span class="inc">${[`Up to ${K} live class${K > 1 ? "es" : ""} a day, any teacher`, "Extra classes or Sundays: 1 coin each", "Prices include all taxes and charges"].map((t) => `<span>${ic("check", 15, 2.6)}${t}</span>`).join("")}</span>
        ${better ? `<div class="better">${ic("spark", 16, 2)}<span class="grow"><b>Better deal:</b> ${esc(better.name)} is ${money(priceIn(better, cur), cur)} for ${better.kind === "week" ? "7" : "30"} days.</span><button class="chip on" data-a="pickfixed" data-v="${better.id}">Switch</button></div>` : ""}</section></div>`;
  }
  function checkoutView() {
    const cur = curOf(), x = itemOf(S.item), isPlan = !!plan(S.item) || !!customOf(S.item);
    const methods = cur === "INR" ? ["UPI", "Card", "Net banking"] : ["Card", "PayPal"], meth = methods.includes(S.method) ? S.method : methods[0];
    const items = isPlan ? cartOf() : [S.item], lines = items.map((id) => ({ id, x: itemOf(id), price: priceIn(itemOf(id), cur) }));
    const cr = upgradeCredit(me(), x, cur), sub = lines.reduce((a, l) => a + l.price, 0), total = Math.round((sub - cr.amt) * 100) / 100;
    const saved = lines.reduce((a, l) => a + (l.x.kind === "pack" && l.x.n > 1 ? priceIn(plan("single"), cur) * l.x.n - l.price : 0), 0);
    if (S.paying === "busy") return `<div class="full page" style="justify-content:center;align-items:center;text-align:center">${astha("breath", "breathe", "width:200px")}<b class="pt">Processing…</b><p class="sub">Please don't close the app.</p></div>`;
    if (S.paying === "ok") { const r = S.receipt, mm = monthOn(me()); return `<div class="full page" style="text-align:center">${astha("yes", "pop", "width:190px;align-self:center")}<b class="pt">Payment received</b><section class="card" style="display:grid;gap:8px;text-align:left">${(r.lines || [r]).map((y) => `<div class="row"><span class="grow">${esc(itemOf(y.item).name)}</span><b>${money(y.price, y.cur)}</b></div>`).join("")}${r.credit ? `<div class="row sub"><span class="grow">Coins swapped in</span><span>−${money(r.credit, r.cur)}</span></div>` : ""}${r.gst ? `<div class="row sub"><span class="grow">Includes GST</span><span>${money(r.gst, r.cur)}</span></div>` : ""}<div class="row"><span class="grow"><b>Paid</b></span><b>${money(r.amount, r.cur)}</b></div><div class="row sub"><span class="grow">Receipt</span><span>${r.ref}</span></div><div class="row sub"><span class="grow">Paid by</span><span>${r.method}</span></div><div class="row sub"><span class="grow">You have</span><span>${mm ? `${Period(mm)} until ${fmtDate(mm.to)}` : ""}${mm && credits(me()) ? " + " : ""}${credits(me()) ? `${credits(me())} coins` : ""}${me().replays ? " + Replays" : ""}</span></div></section>${S.pendingDone ? `<p><b>Booked:</b> ${esc(S.pendingDone)}</p>` : ""}<p class="hint">${S.receipt && S.receipt.test ? "Test payment: no money moved." : "A receipt is on its way to your email."}</p><button class="btn sage" data-a="close">Done</button></div>`; }
    return `<div class="full page checkout"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><span class="roletag">${S.payLive && meth !== "PayPal" ? (S.payTest ? "Razorpay test mode · no real money" : "Secure payment by Razorpay") : "Test checkout · no real money"}</span><b class="pt">Your order</b>
      ${isPlan ? upsellBlock(cur, x) : ""}
      <p class="sec" style="margin-bottom:-4px">Bill</p><section class="card bill">${lines.map((l, i) => `<div class="row"><span class="grow">${esc(l.x.name)}${i ? ` <button class="link" data-a="extra" data-v="${l.id}">remove</button>` : ""}</span><b>${money(l.price, cur)}</b></div>`).join("")}
        ${cr.amt ? `<div class="row"><span class="grow">Your ${cr.coins} unused coin${cr.coins === 1 ? "" : "s"}</span><b style="color:var(--sage)">−${money(cr.amt, cur)}</b></div>` : ""}
        <div class="row sub"><span class="grow">Taxes and charges</span><span>Included${cur === "INR" ? " (GST inside)" : ""}</span></div>
        <div class="row tot"><span class="grow"><b>To pay</b></span><b>${money(total, cur)}</b></div>
        ${saved > 0 ? `<div class="savebar">${ic("check", 14, 3)} You save ${money(saved, cur)} compared with single coins</div>` : ""}</section>
      <p class="sec" style="margin-bottom:-4px">Pay with</p>${methods.map((mt) => `<button class="opt ${meth === mt ? "on" : ""}" data-a="method" data-v="${mt}"><span>${mt}</span><span class="rd"></span></button>`).join("")}
      <button class="btn ghost sm" data-a="payfail">Test a failed payment</button>${S.err ? `<div class="oops">${astha("oops", "pop", "width:84px;flex:none")}<p class="err">${esc(S.err)}</p></div>` : ""}
      <div class="paybar"><span class="grow"><b>${money(total, cur)}</b><span>${lines.length > 1 ? `${lines.length} items` : esc(x.name)}</span></span><button class="btn" data-a="pay">Pay${S.payLive && !S.payTest && meth !== "PayPal" ? "" : " (test)"}</button></div></div>`;
  }

  // ===================================================================== SETTINGS (every role): S.set picks the page
  const PREFS = { r24: true, r15: true, push: true, email: true, nbook: true, nrev: true, nrep: true, news: false };
  const prefs = (u) => (u.prefs = { ...PREFS, ...(u.prefs || {}) });
  const WA_LINK = "https://wa.me/" + HELP_WA.replace(/[^0-9]/g, "");
  const lrow = (icn, t, s, href) => `<a class="item" href="${href}" target="_blank" rel="noopener"><span class="di">${ic(icn, 20)}</span><span><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">${ic("chev", 20)}</span></a>`;
  const srow = (icn, t, s, page) => row(icn, t, s, `data-a="set" data-v="${page}"`);
  const togRow = (k, t, s) => { const on = prefs(me())[k]; return `<div class="check"><span><b>${t}</b><div class="sub">${s}</div></span><button class="tog ${on ? "on" : ""}" data-a="pref" data-k="${k}" aria-label="${esc(t)}" aria-pressed="${on}"></button></div>`; };
  const SET_TITLES = { practice: "My practice", appearance: "Appearance", details: "Personal details", notify: "Notifications", tz: "Time zone", account: "Account and password", away: "Take a break", rules: "Teaching guidelines", myrev: "My reviews and reports", profile: "Edit profile", legal: "Terms and privacy", users: "All users" };
  const err1 = () => (S.err ? `<p class="err" role="alert">${esc(S.err)}</p>` : "");
  function setView() {
    const u = me(), t = u.tid ? TT(u.tid) : null, f = S.f, k = S.set;
    const val = (key, cur) => esc(f[key] ?? cur ?? "");
    let body = "";
    if (k === "details" && t) {
      const sel = f.subjects || t.subjects;
      body = `<div class="row" style="gap:16px">${(f.photo ?? t.photo) ? `<img class="av lg" src="${f.photo ?? t.photo}" alt="">` : `<span class="av lg ini">${ini(t.name)}</span>`}<div class="drop" style="flex:1;padding:14px"><b>Change photo</b><span>Face clearly visible</span><input type="file" data-file="photo" accept="image/*" aria-label="Profile photo"></div></div>
        <div class="form"><label class="lbl">Full name<input class="inp" data-f="dname" value="${val("dname", t.name)}"></label><label class="lbl">City and country<input class="inp" data-f="dcity" value="${val("dcity", t.city)}"></label>
        <label class="lbl">WhatsApp number<input class="inp" data-f="dphone" type="tel" value="${val("dphone", t.phone)}"></label><p class="hint" style="margin-top:-8px">Only our team sees it. Students never do.</p>
        <label class="lbl">Languages you teach in<input class="inp" data-f="dlangs" value="${val("dlangs", t.langs)}"></label>
        <label class="lbl">Years of teaching<select class="inp" data-f="dyears">${["Less than 1", "1-2", "3-5", "6-10", "More than 10", String(t.years)].filter((y, i, a) => y && a.indexOf(y) === i).map((y) => `<option ${String(f.dyears ?? t.years) === y ? "selected" : ""}>${esc(y)}</option>`).join("")}</select></label>
        <span class="lbl">Subjects</span><div class="subjects">${SUBJECTS.map((x) => `<button class="chip ${sel.includes(x) ? "on" : ""}" data-a="dsubj" data-s="${x}">${x}</button>`).join("")}</div><p class="hint">You are ranked separately in each subject. A new subject starts at the default rating.</p>
        ${err1()}<button class="btn" data-a="savedetails">Save details</button></div>`;
    }
    if (k === "profile") body = `<div class="form"><label class="lbl">Your name<input class="inp" data-f="dname" value="${val("dname", u.name)}"></label>
        ${u.parent ? `<label class="lbl">Parent or guardian<input class="inp" data-f="dpname" value="${val("dpname", u.parent.name)}"></label><label class="lbl">Their email<input class="inp" data-f="dpemail" type="email" value="${val("dpemail", u.parent.email)}"></label><p class="hint" style="margin-top:-8px">They get a copy of every booking and receipt.</p>` : ""}
        ${err1()}<button class="btn" data-a="saveprofile">Save</button></div>`;
    if (k === "practice") { const pf = u.profile; body = pf ? `<section class="card menu">${[["Goals", (pf.goals || []).map((g) => (GOALS.find((x) => x[0] === g) || [])[1]).join(", ")], ["Experience", (LEVELS.find((x) => x[0] === pf.level) || [])[1]], ["How often", (DPW.find((x) => x[0] === pf.dpw) || [])[1]], ["Classes a day", String(pf.k)], ["Class times", (pf.slots || []).map((id) => (DB.slots.find((x) => x.id === id) || {}).t).filter(Boolean).join(", ") || "Any"]].map(([a2, b2]) => `<div class="qrow" style="grid-template-columns:1fr"><span><div class="sub">${a2}</div><div class="t">${esc(b2 || "")}</div></span></div>`).join("")}</section><button class="btn" data-a="onbredo">Change my answers</button><p class="hint">Your answers pick the courses marked "For you", the plan we recommend and the class times marked in Coming up. Only you see them.</p>` : `<p class="sub">Five quick questions help us pick classes, courses and a plan for you.</p><button class="btn" data-a="onbredo">Answer now</button>`; }
    if (k === "notify") body = `<p class="sub">Choose what Yogenza tells you about, and how.</p>
      <p class="sec">Class reminders</p><section class="card" style="padding:6px 18px">${togRow("r24", "24 hours before", "A reminder the day before each booked class")}${togRow("r15", "15 minutes before", "Time to roll out your mat")}</section>
      ${u.role === "teacher" ? `<p class="sec">Your teaching</p><section class="card" style="padding:6px 18px">${togRow("nbook", "New bookings", "When a student books one of your classes")}${togRow("nrev", "New reviews", "When a student reviews your class")}${togRow("nrep", "Reports and team messages", "Always recommended")}</section>` : ""}
      ${u.role === "admin" ? `<p class="sec">Admin</p><section class="card" style="padding:6px 18px">${togRow("nbook", "New teacher applications", "As soon as someone applies")}${togRow("nrep", "New reports", "When a student reports a class")}</section>` : ""}
      <p class="sec">How</p><section class="card" style="padding:6px 18px">${togRow("push", "Phone notifications", "On this phone, once the app is on your home screen")}${togRow("email", "Email", esc(u.email))}${u.role === "student" ? togRow("news", "News and offers", "New teachers, workshops, retreats in Rishikesh. Rarely.") : ""}</section>
      <p class="hint">Saved on this phone in the test version. Real notifications come with the live build.</p>`;
    if (k === "appearance") { const ap = lsGet("yz-appearance") || "light", skin = lsGet("yz-skin");
      const o = (v, t, d) => `<button class="opt ${ap === v ? "on" : ""}" data-a="setappear" data-v="${v}"><span><b>${t}</b><span class="sub" style="display:block">${d}</span></span><span class="rd"></span></button>`;
      body = `${o("light", "Light (default)", "Deodar & Turmeric: cedar green, turmeric, khadi white")}${o("dark", "Dark", "Ganga Mist & Brass: river slate and brass, easy on the eyes")}${o("system", "System", "Follows your phone: light by day, dark at night if your phone does")}
        ${SKIN_OK(skin) ? `<div class="nudge"><span class="grow"><b>A trial style is on</b><span>${esc(skin)}. Your choice above shows once you go back to the standard look.</span></span><button class="chip on" data-a="clearskin">Standard look</button></div>` : ""}
        <p class="hint">Saved on this phone.</p>`; }
    if (k === "tz") { const cur = (u.prefs && u.prefs.tz) || ""; body = `<p class="sub">Class times show in this time zone. India time is always shown too.</p>
      <button class="opt ${!cur ? "on" : ""}" data-a="settz" data-v=""><span><b>Automatic</b><span class="sub" style="display:block">From this phone: ${esc(tz)}</span></span><span class="rd"></span></button>
      ${TZS.filter((z) => z !== tz).map((z) => `<button class="opt ${cur === z ? "on" : ""}" data-a="settz" data-v="${z}"><span>${z.replace(/_/g, " ").replace("/", " · ")}</span><span class="rd"></span></button>`).join("")}`; }
    if (k === "account") body = `<section class="card" style="display:grid;gap:4px"><span class="hint">Signed in as</span><b>${esc(u.email)}</b><span class="sub">${u.provider === "google" ? "With Google" : "With email and password"}</span></section>
      <div class="form"><b>Change email</b><label class="lbl">New email<input class="inp" data-f="nemail" type="email" value="${val("nemail", "")}"></label><button class="btn ghost" data-a="saveemail">Change email</button></div>
      <div class="form"><b>${u.pass ? "Change password" : "Add a password"}</b>${u.pass ? `<label class="lbl">Current password<input class="inp" data-f="opass" type="password" autocomplete="current-password" value="${val("opass", "")}"></label>` : `<p class="sub">You sign in with Google. A password lets you sign in with email too.</p>`}
        <label class="lbl">New password<input class="inp" data-f="npass" type="password" autocomplete="new-password" value="${val("npass", "")}"></label><span class="hint" style="margin-top:-8px">At least 8 characters, with a letter and a number.</span>
        ${err1()}<button class="btn" data-a="savepass">Save password</button></div>
      <button class="btn danger sm" data-a="delacct">Delete my account</button><p class="hint">${u.role === "teacher" ? "Your profile and classes are removed. Earnings still due are paid first." : "Unused sessions are lost when you delete your account."}</p>`;
    if (k === "away" && t) body = `<section class="card" style="padding:6px 18px"><div class="check"><span><b>I'm taking a break</b><div class="sub">Your classes are hidden from students until you come back. Booked students are told and get their session back.</div></span><button class="tog ${t.away ? "on" : ""}" data-a="away" aria-label="Take a break" aria-pressed="${!!t.away}"></button></div></section>
      ${t.away ? `<label class="lbl">Back on (optional)<input class="inp" data-f="awayto" type="date" min="${new Date().toISOString().slice(0, 10)}" value="${esc(f.awayto ?? t.awayTo ?? "")}"></label><button class="btn ghost" data-a="awaysave">Save date</button>` : ""}
      <p class="hint">Breaks do not lower your ranking. Cancelling a single class less than 24 hours ahead can.</p>`;
    if (k === "rules") body = `${astha("scroll", "float", "width:150px;margin:0 auto")}<p class="sub">What every Yogenza teacher agrees to. Our team checks reports against these.</p>
      <section class="card" style="display:grid;gap:12px">${[["Start on time", "Open the room 5 minutes early. Cancel at least 24 hours ahead."], ["Camera on, quiet room", "Your own camera, microphone and a stable connection. Face the light."], ["Keep it on Yogenza", "No phone numbers, emails, social handles or outside payments in class or chat. Contact details are hidden automatically."], ["Safety first", "Ask about injuries and pregnancy, offer modifications, never force a posture."], ["Respect every student", "Any age, any body, any level. Under-18s practise with a parent's consent."], ["Honest profile", "Real certificates, real photo, real experience. False details mean removal."]].map(([h, d], i) => `<div class="row" style="align-items:flex-start;gap:12px"><span class="badge hariom" style="width:26px;justify-content:center;padding:0">${i + 1}</span><span><b>${h}</b><div class="sub">${d}</div></span></div>`).join("")}</section>
      <p class="hint">Questions? Message the team on WhatsApp.</p>`;
    if (k === "myrev") { const revs = DB.reviews.filter((r) => r.uid === u.id).sort((a, b) => b.at - a.at), reps = DB.complaints.filter((c) => c.uid === u.id).sort((a, b) => b.at - a.at);
      body = `<p class="sec">Reports</p><section class="card">${reps.map((c) => `<div class="rev"><div class="row"><b class="grow">${c.type}</b><span class="badge ${c.status === "upheld" ? "ok" : c.status === "open" ? "warn" : "mute"}">${c.status === "upheld" ? "Confirmed" : c.status === "open" ? "Being checked" : "Closed"}</span></div><span class="sub">${esc(TT(c.tid)?.name || "")} · ${esc(c.cls)} · ${ago(c.at)}</span>${c.status === "upheld" && c.refunded ? '<span class="hint">You got a session back.</span>' : c.status === "dismissed" ? '<span class="hint">Our team found it was not the teacher\'s fault, often the connection on one side.</span>' : ""}</div>`).join("") || '<p class="sub" style="margin-top:6px">No reports.</p>'}</section>
      <p class="sec">Reviews</p><section class="card">${revs.map((r) => `<div class="rev"><div class="row">${stars(r.stars)}<span class="sub grow">${esc(TT(r.tid)?.name || "")} · ${r.subj}</span><span class="hint">${ago(r.at)}</span></div>${r.text ? `<p>${esc(r.text)}</p>` : ""}</div>`).join("") || '<p class="sub" style="margin-top:6px">No reviews yet. You can review after each class.</p>'}</section>`; }
    if (k === "legal") body = `${astha("scroll", "float", "width:150px;margin:0 auto")}<section class="card" style="display:grid;gap:10px"><b>In short</b>${["Yogenza is run by Hariom Yoga Vidya School, Rishikesh, India.", "Live classes happen only in the app. Classes are not recorded unless you have the Replays add-on, and replays stay 7 days.", "Your camera is off by default. If you turn it on, only your teacher sees you.", "Teachers' certificates are kept private and seen only by our team.", "We never sell your data. You can delete your account any time in Account and password.", "Students under 18 practise with a parent's or guardian's consent."].map((x) => `<p class="sub">· ${x}</p>`).join("")}</section>
      <p class="hint">The full Terms of Use and Privacy Policy are published here before launch.</p>`;
    if (k === "users") { const q = (f.usearch || "").trim().toLowerCase(), list = DB.users.filter((x) => !q || (x.name + " " + x.email).toLowerCase().includes(q)).sort((a, b) => a.name.localeCompare(b.name));
      body = `<input class="inp" data-f="usearch" data-redraw placeholder="Search name or email" value="${esc(f.usearch || "")}" autocomplete="off">
      <section class="card menu">${list.map((x) => `<div class="qrow" style="grid-template-columns:auto 1fr"><span class="av ini">${ini(x.name)}</span><span><div class="t">${esc(x.name)} ${x.closed ? '<span class="badge bad">Closed</span>' : ""}</div><div class="sub">${esc(x.email)} · ${x.role === "admin" ? x.title || "Admin" : x.role}</div>
        ${x.id === u.id ? "" : `<div class="row" style="gap:8px;margin-top:8px"><button class="chip sm" data-a="ureset" data-u="${x.id}">Send password reset</button><button class="chip sm ${x.closed ? "on" : "danger"}" data-a="uclose" data-u="${x.id}">${x.closed ? "Reopen" : "Close account"}</button></div>`}</span></div>`).join("") || '<p class="sub" style="padding:14px 0">No one found.</p>'}</section>`; }
    return `<div class="full page"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><b class="pt">${SET_TITLES[k] || "Settings"}</b>${body}</div>`;
  }
  // teacher replies to a report; admin invites a team member
  const replySheet = () => { const c = DB.complaints.find((x) => x.id === S.rid); return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Your side</b><p class="sub">${esc(c.type)} · ${esc(c.cls)}${c.note ? `: “${esc(c.note)}”` : ""}</p><p class="hint">Only the Yogenza team reads this. Be specific: what happened, and what you did.</p>
    <textarea class="inp area" data-f="treply" style="min-height:110px" maxlength="600">${esc(S.f.treply ?? c.reply ?? "")}</textarea>${err1()}<button class="btn" data-a="sendreply">Send to the team</button></div></div>`; };
  const inviteSheet = () => { const f = S.f; return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Invite a team member</b>
    <label class="lbl">Name<input class="inp" data-f="iname" value="${esc(f.iname || "")}"></label><label class="lbl">Email<input class="inp" data-f="iemail" type="email" value="${esc(f.iemail || "")}"></label>
    ${[["Admin", "Everything"], ["Support", "Reports and students only"], ["Reviewer", "Teacher applications only"]].map(([r, d]) => `<button class="opt ${(f.irole || "Support") === r ? "on" : ""}" data-a="irole" data-v="${r}"><span><b>${r}</b><span class="sub" style="display:block">${d}</span></span><span class="rd"></span></button>`).join("")}
    ${err1()}<button class="btn" data-a="invite">Send invite</button></div></div>`; };

  // public teacher profile (students, and admin preview)
  function tprof() {
    const t = TT(S.tid), o = overall(t), revs = DB.reviews.filter((r) => r.tid === t.id).sort((a, b) => b.at - a.at), up = DB.slots.filter((s) => s.tc === t.id);
    return `<div class="full page tprof"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="hero">${av(t)}<b class="pt">${esc(t.name)}</b><span class="sub">${esc(t.city)} · teaches in ${esc(t.langs)}</span><div class="tags" style="justify-content:center">${t.hariom ? '<span class="badge hariom">Hariom faculty</span>' : ""}<span class="badge ok">${ic("shield", 14, 2)} Certificates verified</span></div></div>
      <div class="kv"><div><b>${o.a ? o.a.toFixed(2) : "New"}</b><span>${o.n} reviews</span></div><div><b>${t.classes}</b><span>classes taught</span></div><div><b>${reliability(t)}%</b><span>reliable</span></div></div>
      <section class="card"><b>Ranking</b><div class="list" style="margin-top:10px">${t.subjects.map((s) => { const r = rankOf(t, s); return `<div class="row"><span class="grow">${s}</span><span class="sub">${stars(stat(t, s).a, 12)}</span><span class="badge ${r === 1 ? "hariom" : "mute"}">#${r} of ${ranking(s).length}</span></div>`; }).join("")}</div></section>
      <section class="card" style="display:grid;gap:10px"><b>About</b>${videoShow(t)}<p class="sub">${esc(t.bio)}</p><p class="sub">${esc(String(t.years))} years teaching</p></section>
      ${up.length ? `<section class="card"><b>Live classes</b>${up.map((s) => `<div class="row" style="margin-top:10px"><span class="grow">${esc(s.t)}</span><span class="sub">${local(startOf(0, s.h))} · ${s.days.length} days a week</span></div>`).join("")}</section>` : ""}
      <section class="card"><b>Student reviews</b>${revs.length ? revs.map((r) => `<div class="rev"><div class="row">${stars(r.stars)}<span class="sub grow">${esc(r.by)} · ${r.subj}</span><span class="hint">${ago(r.at)}</span></div>${r.text ? `<p>${esc(r.text)}</p>` : ""}${r.tags?.length ? `<div class="tags">${r.tags.map((g) => `<span class="badge mute">${g}</span>`).join("")}</div>` : ""}</div>`).join("") : '<p class="sub" style="margin-top:6px">No reviews yet.</p>'}</section>
      <p class="proto">Sample reviews</p></div>`;
  }

  // class flow: waiting room → live room (report) → after class (review)
  function wait() {
    const t = TT(DEMO.tc), left = DEMO.at - Date.now();
    return `<div class="full wait"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button>
      <div class="breath">${astha("breath", "breathe")}<div class="cue" data-cue>Breathe in</div><p class="sub">Settle in. Follow the octopus: in as it grows, out as it softens.</p></div>
      <p class="starts">${left > 0 ? `Class starts in <b class="count" data-count>${mmss(left)}</b>` : "<b>Your teacher is live</b>"}</p>
      <section class="card row">${av(t, "lg")}<div><b>${DEMO.t}</b><p class="sub">${t.name} · ${DEMO.len} min · ${DEMO.lvl}</p></div></section>
      <section class="card"><b>Today's focus</b><p class="sub" style="margin-top:4px">Grounding through the feet and a long, easy breath. Gentle, steady, no rush.</p><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:12px"><span class="pill soft">Mat</span><span class="pill soft">Block or books</span><span class="pill soft">Strap or scarf</span><span class="pill soft">Water</span></div></section>
      <section class="card" style="padding:6px 18px"><div class="check"><span><b>Camera</b><div class="sub">Off by default. If on, only your teacher sees you.</div></span><button class="tog ${S.cam ? "on" : ""}" data-a="cam" aria-label="Camera"></button></div><div class="check"><span><b>Microphone</b><div class="sub">Everyone is muted. Use raise hand to ask.</div></span><button class="tog" disabled aria-label="Microphone (muted)"></button></div></section>
      <button class="btn" data-a="layer" data-l="room">Enter class</button><p class="proto">Demo: the class is open now</p></div>`;
  }
  const testCode = () => { try { return localStorage.getItem("yz-testcode") || ""; } catch { return ""; } };
  // ---------- live class room (both roles): video, whiteboard, chat panel, people panel
  const hm = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  function liveHeader(lk, title) {
    const left = Math.max(0, DEMO.len - Math.floor((Date.now() - (S.joinedAt || Date.now())) / 60000));
    const here = lk.state === "on" ? YZLive.people().length : 0;
    return `<header class="lhead"><button class="ib" data-a="${S.layer === "teach" ? "endteach" : "leave"}" aria-label="Leave">${ic("back", 22, 2)}</button><div class="grow"><b>${esc(title)}</b><span>${lk.state === "on" ? `${here} here` : lk.state === "connecting" ? "Connecting…" : "Demo room"}</span></div><span class="tleft ${left <= 5 ? "warn" : ""}">${left} min left</span><span class="livepill"><i></i>${lk.state === "on" ? "Live" : "Demo"}</span></header>`;
  }
  function chatPanel(lk) {
    const msgs = lk.state === "on" ? lk.chat : [{ who: TT(DEMO.tc).name, text: "Welcome everyone. Find a comfortable seat.", at: Date.now() - 60000, teacher: true }, { who: "Anna K.", text: "Good evening from Berlin 🙏", at: Date.now() - 30000 }];
    return `<aside class="lpanel"><div class="lpanel-h"><b>Chat</b><button class="ib" data-a="panel" data-v="" aria-label="Close">${ic("x", 20, 2)}</button></div>
      <p class="guard">${ic("shield", 15, 2)} Keep classes and payments on Yogenza. Phone numbers, emails and links are hidden here.</p>
      <div class="lk-msgs">${msgs.map((m) => `<div class="m ${m.me ? "me" : ""}"><span class="who">${esc(m.who)}${m.teacher ? ' <em>Teacher</em>' : ""} · ${hm(m.at)}</span><p>${esc(m.text)}</p></div>`).join("") || '<p class="sub" style="padding:12px">No messages yet. Say hello.</p>'}</div>
      <form class="lk-send" data-chatform><input class="inp" data-f="chatmsg" value="${esc(S.f.chatmsg || "")}" placeholder="Message" maxlength="300" enterkeyhint="send" autocomplete="off"><button class="btn sage" data-a="say">Send</button></form></aside>`;
  }
  function peoplePanel(lk) {
    const teach = S.layer === "teach", list = lk.state === "on" ? YZLive.people() : [];
    const hands = list.filter((x) => x.hand && !x.local);
    const row = (x) => `<li class="prow"><span class="pav ${x.teacher ? "t" : ""}">${esc(ini(x.name === "You" ? me().name : x.name))}</span><span class="grow"><b>${esc(x.name)}</b>${x.teacher ? " <em>Teacher</em>" : ""}<small>${[x.hand ? "✋ hand raised" : "", x.speak ? "can speak" : "", x.cam ? "camera on" : ""].filter(Boolean).join(" · ")}</small></span>
      <span class="pst">${x.mic ? ic("micon", 16) : `<span class="off">${ic("mic", 16)}</span>`}</span>
      ${teach && !x.teacher && !x.local ? `<span class="pacts">${x.speak ? `<button class="chip sm" data-a="mod" data-m="unspeak" data-i="${x.id}">Mute</button>` : `<button class="chip sm on" data-a="mod" data-m="speak" data-i="${x.id}">Let speak</button>`}${x.cam ? `<button class="chip sm" data-a="mod" data-m="camoff" data-i="${x.id}" data-s="${x.camSid}">Cam off</button>` : ""}<button class="chip sm danger" data-a="mod" data-m="remove" data-i="${x.id}" data-n="${esc(x.name)}">Remove</button></span>` : ""}</li>`;
    return `<aside class="lpanel"><div class="lpanel-h"><b>People (${list.length})</b><button class="ib" data-a="panel" data-v="" aria-label="Close">${ic("x", 20, 2)}</button></div>
      ${lk.state !== "on" ? '<p class="sub" style="padding:14px">The people list shows when live video is on.</p>' : ""}
      ${teach && list.length > 1 ? `<button class="btn ghost sm" style="margin:0 12px 8px;width:calc(100% - 24px)" data-a="mod" data-m="muteall">Mute all students</button>` : ""}
      ${hands.length ? `<p class="plabel">Hands raised (${hands.length})</p><ul class="plist">${hands.map(row).join("")}</ul>` : ""}
      <p class="plabel">In class</p><ul class="plist">${list.filter((x) => !(x.hand && !x.local)).map(row).join("")}</ul></aside>`;
  }
  function boardStage(teach) {
    const t = YZLive.board.tool;
    const colors = ["#262926", "#B86B4B", "#4A6356", "#2F6DB5"];
    return `<div class="boardwrap"><div class="board" data-lk-board></div>${teach ? `<div class="btools">${colors.map((c) => `<button class="sw ${!t.eraser && t.color === c ? "on" : ""}" style="background:${c}" data-a="pen" data-v="${c}" aria-label="Pen colour"></button>`).join("")}<button class="bt ${t.width === 3 && !t.eraser ? "on" : ""}" data-a="penw" data-v="3" aria-label="Thin">S</button><button class="bt ${t.width === 8 && !t.eraser ? "on" : ""}" data-a="penw" data-v="8" aria-label="Thick">L</button><button class="bt ${t.eraser ? "on" : ""}" data-a="eraser" aria-label="Eraser">⌫</button><button class="bt" data-a="undo" aria-label="Undo">↶</button><button class="bt" data-a="clearb" aria-label="Clear">Clear</button></div>` : '<span class="bnote">Teacher’s whiteboard</span>'}</div>`;
  }
  function liveControls(btns) { return `<div class="lctrls">${btns.map(([a, icn, label, on, extra = "", badge = 0, dis = false]) => `<button class="lc ${on ? "on" : ""} ${a === "leave" || a === "endteach" ? "end" : ""}" data-a="${a}" ${extra} ${dis ? "disabled" : ""} aria-label="${label}">${icn}<small>${label}</small>${badge ? `<b class="badge-n">${badge}</b>` : ""}</button>`).join("")}</div>`; }
  function hearBtn(lk) { return lk.state === "on" && !lk.canHear ? `<button class="hear" data-a="hear">🔊 Tap to hear the class</button>` : ""; }
  function room() {
    const t = TT(DEMO.tc), lk = YZLive.S, on = lk.state === "on", tid = on && YZLive.teacherId();
    const note = lk.state === "ended" ? lk.msg : on ? lk.msg || (tid ? "" : "Waiting for your teacher to start…") : lk.msg;
    const stage = lk.boardOpen ? boardStage(false) : `<div class="vstage">${tid && YZLive.has(tid) ? `<div class="vfill" data-lk-v="${tid}"></div>` : `<img class="vfill" src="${t.photo}" alt="">`}<div class="vname"><b>${t.name}</b><span>${DEMO.t}</span></div></div>`;
    const self = S.cam ? `<div class="pip">${on ? '<div class="vfill mirror" data-lk-v="self"></div>' : '<video autoplay playsinline muted data-self></video>'}<span>You</span></div>` : "";
    return `<div class="full lroom ${S.panel ? "has-panel" : ""}">${liveHeader(lk, DEMO.t)}<div class="lbody"><main class="lmain">${stage}${self}${note ? `<div class="lnote">${esc(note)}</div>` : ""}${hearBtn(lk)}${S.hand ? '<div class="handup">✋ Hand raised</div>' : ""}</main>${S.panel === "chat" ? chatPanel(lk) : S.panel === "people" ? peoplePanel(lk) : ""}</div>
      ${liveControls([
        lk.canSpeak && on ? ["smic", ic(lk.micOn ? "micon" : "mic", 22), lk.micOn ? "Mic on" : "Muted", lk.micOn] : ["hand", ic("hand", 22), S.hand ? "Lower" : "Hand", S.hand],
        ["cam", ic("cam", 22), "Camera", S.cam],
        ["panel", ic("chat", 22), "Chat", S.panel === "chat", 'data-v="chat"', S.panel === "chat" ? 0 : lk.unread],
        ["panel", ic("users", 22), "People", S.panel === "people", 'data-v="people"'],
        ["sheet", ic("flag", 22), "Report", false, 'data-v="report"'],
        ["leave", ic("phone", 22), "Leave", false],
      ])}</div>`;
  }
  function teachRoom() {
    const t = myT(), lk = YZLive.S, on = lk.state === "on";
    const studs = on ? YZLive.people().filter((x) => !x.teacher && !x.local) : [];
    const camStuds = studs.filter((x) => x.cam && YZLive.has(x.id));
    let stage;
    if (lk.boardOpen) stage = boardStage(true);
    else if (camStuds.length) stage = `<div class="vgrid g${Math.min(camStuds.length, 4)}">${camStuds.map((x) => `<div class="tile"><div class="vfill" data-lk-v="${x.id}"></div><span>${esc(x.name)}${x.hand ? " ✋" : ""}</span></div>`).join("")}</div>`;
    else stage = `<div class="vstage">${on && YZLive.has("self") ? `<div class="vfill ${lk.screenOn ? "" : "mirror"}" data-lk-v="self"></div>` : t.photo ? `<img class="vfill" src="${t.photo}" alt="">` : ""}<div class="vname"><b>${on ? `${studs.length} student${studs.length === 1 ? "" : "s"} here` : "Not live yet"}</b><span>${on ? "Their cameras are off" : lk.msg || ""}</span></div></div>`;
    const self = (lk.boardOpen || camStuds.length) && on && YZLive.has("self") ? `<div class="pip"><div class="vfill ${lk.screenOn ? "" : "mirror"}" data-lk-v="self"></div><span>You</span></div>` : "";
    const hands = studs.filter((x) => x.hand).length;
    const btns = [
      ["tmic", ic(lk.micOn ? "micon" : "mic", 22), lk.micOn ? "Mic on" : "Muted", lk.micOn],
      ["tcam", ic("cam", 22), "Camera", lk.camOn],
      ["board", ic("progress", 22), lk.boardOpen ? "Video" : "Board", lk.boardOpen],
      ["panel", ic("chat", 22), "Chat", S.panel === "chat", 'data-v="chat"', S.panel === "chat" ? 0 : lk.unread],
      ["panel", ic("users", 22), "People", S.panel === "people", 'data-v="people"', hands],
      ["endteach", ic("phone", 22), "End", false],
    ];
    if (on && YZLive.canShare()) btns.splice(3, 0, ["screen", ic("replay", 22), lk.screenOn ? "Stop share" : "Share", lk.screenOn]);
    return `<div class="full lroom ${S.panel ? "has-panel" : ""}">${liveHeader(lk, DEMO.t)}<div class="lbody"><main class="lmain">${stage}${self}${lk.msg && on ? `<div class="lnote">${esc(lk.msg)}</div>` : ""}${hands && S.panel !== "people" ? `<button class="handup" data-a="panel" data-v="people">✋ ${hands} hand${hands > 1 ? "s" : ""} raised</button>` : ""}${hearBtn(lk)}</main>${S.panel === "chat" ? chatPanel(lk) : S.panel === "people" ? peoplePanel(lk) : ""}</div>${liveControls(btns)}</div>`;
  }
  // Real lesson videos are private while Yogenza is tested (owner, 2026-12-06): only the VIDEO_CODE (a Cloudflare secret) plays them.
  // Kept apart from the live-class test code so one never breaks the other.
  const vcodeSheet = () => `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Video code</b><p class="sub">The recorded lessons play only with the school's video code while the app is being tested.</p><input class="inp" data-f="vcode" inputmode="numeric" autocapitalize="off" autocomplete="off" value="${esc(S.f.vcode ?? (lsGet("yz-videocode") || ""))}">${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="savevcode">Play videos</button>${lsGet("yz-videocode") ? '<button class="link" data-a="clearvcode">Forget the code on this phone</button>' : ""}</div></div>`;
  const codeSheet = () => `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Test code</b><p class="sub">Live video is protected while we test. Enter the code you set in Cloudflare.</p><input class="inp" data-f="code2" autocapitalize="off" autocomplete="off" value="${esc(S.f.code2 || "")}">${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="savecode">Join</button><button class="link" data-a="skipcode">Skip: use the simulated room</button></div></div>`;
  function connectLive(role) {
    const u = me();
    YZLive.join({ role, name: short(u.name), code: testCode(), roomName: "demo", onUpdate: () => {
      if (YZLive.S.state === "badcode" && S.sheet !== "code") { try { localStorage.removeItem("yz-testcode"); } catch {} S.sheet = "code"; S.err = YZLive.S.msg; }
      if (S.layer === "room" || S.layer === "teach") render();
    } });
  }
  async function enterLive(role) {
    S.codeFor = role; let on = false;
    try { on = (await (await fetch("/api/status", { cache: "no-store" })).json()).video; } catch {}
    if (S.layer !== (role === "teacher" ? "teach" : "room")) return;
    if (on && !testCode()) { S.sheet = "code"; S.err = ""; render(); } else connectLive(role);
  }
  const reportSheet = () => { const f = S.f; return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Report a problem</b><p class="sub">About ${TT(DEMO.tc).name}'s class. Our team reads every report; it only counts against the teacher if we confirm it.</p>
    ${REPORT_TYPES.map((r) => `<button class="opt ${f.rtype === r ? "on" : ""}" data-a="rtype" data-v="${r}"><span>${r}</span><span class="rd"></span></button>`).join("")}
    <textarea class="inp area" data-f="rnote" style="min-height:80px" placeholder="What happened? (optional)">${esc(f.rnote || "")}</textarea>${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="sendreport">Send report</button></div></div>`; };
  function done() {
    const t = TT(DEMO.tc), f = S.f;
    return `<div class="full done"><div style="display:grid;gap:12px">${astha("lotus", "pop float", "width:190px;margin:0 auto")}<h2>Beautiful practice, ${esc(me().name.split(" ")[0])}</h2><span class="pill clay" style="justify-self:center">${S.streak}-day streak 🔥</span></div>
      ${S.reviewed ? `<div class="card" style="text-align:center">${astha("heart", "pop float", "width:120px;margin:0 auto 6px")}<b>Thank you for your review</b><p class="sub" style="margin-top:4px">It helps other students find the right teacher, and helps ${t.name.replace(/^Yogi(ni)? /, "")} teach better.</p></div>` : `<section class="card" style="display:grid;gap:12px;text-align:center"><div class="row" style="justify-content:center">${av(t)}<b>Rate ${t.name}</b></div>
        <div class="rate">${[1, 2, 3, 4, 5].map((i) => `<button class="${(f.stars || 0) >= i ? "on" : ""}" data-a="stars" data-v="${i}" aria-label="${i} stars">${star(true, 34)}</button>`).join("")}</div>
        <div class="tags" style="justify-content:center">${REVIEW_TAGS.map((g) => `<button class="chip ${(f.tags || []).includes(g) ? "on" : ""}" data-a="rtag" data-v="${g}" style="height:32px;font-size:13px">${g}</button>`).join("")}</div>
        <textarea class="inp area" data-f="rtext" style="min-height:70px" placeholder="Anything to add? (optional)">${esc(f.rtext || "")}</textarea>${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="sendreview">Send review</button></section>`}
      <p class="sub">${me().replays ? "The replay is in Library, Replays, for 7 days." : "Watch it again with the Replays add-on."} Something wrong? <button class="link" data-a="sheet" data-v="report">Report a problem</button></p>
      <button class="btn sage" data-a="close">Done</button></div>`;
  }
  function player() {
    const r = REPLAYS[S.replay], t = TT(r.tc);
    return `<div class="full player"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><div class="vid">${t.photo ? `<img src="${t.photo}" alt="">` : ""}<div class="pl"><span>${ic("play", 30, 2)}</span></div></div><div class="info"><b style="font-size:20px">${r.t}</b><p class="sub">${t.name} · recorded live ${r.ago === 1 ? "yesterday" : `${r.ago} days ago`}</p><div class="meter"><i style="width:22%"></i></div><p class="sub">Available for ${r.left} more days</p></div></div>`;
  }

  // ===================================================================== TEACHER DASHBOARD
  const myT = () => TT(me().tid);
  const statusBadge = (t) => ({ approved: '<span class="badge ok">Approved</span>', pending: '<span class="badge warn">Under review</span>', changes: '<span class="badge warn">Changes requested</span>', rejected: '<span class="badge bad">Not approved</span>', draft: '<span class="badge mute">Not submitted</span>' }[t.status] + (t.suspended ? ' <span class="badge bad">Paused</span>' : ""));
  function thome() {
    const t = myT();
    if (t.status !== "approved") {
      const stepsL = [["Application sent", true], ["Certificates checked", t.certs.every((c) => c.status === "verified")], ["Short demo class with our team", false], ["Profile goes live", false]];
      return `<p class="hello">Namaste, ${esc(t.name.split(" ")[0])}</p><section class="card" style="display:grid;gap:12px">${astha("warrior", "sway", "width:170px;margin:0 auto")}<div class="row"><b class="grow" style="font-size:19px">Your application</b>${statusBadge(t)}</div>
        ${t.status === "changes" ? `<div class="card" style="background:var(--clay-soft);box-shadow:none"><b>Message from the team</b><p class="sub" style="margin-top:4px">${esc(t.note || "Please update your application.")}</p></div><button class="btn" data-a="tab" data-v="tprofile">Update my profile</button>` : t.status === "rejected" ? `<p class="sub">${esc(t.note || "We could not approve your application this time.")}</p>` : `<p class="sub">Submitted ${fmtDate(t.applied)}. We usually reply within 3 working days.</p>`}
        <div class="list">${stepsL.map(([s, ok], k) => `<div class="row"><span class="badge ${ok ? "ok" : "mute"}" style="width:26px;justify-content:center;padding:0">${ok ? "✓" : k + 1}</span><span>${s}</span></div>`).join("")}</div></section>
        <section class="card"><b>While you wait</b><p class="sub" style="margin-top:4px">Polish your bio and add every certificate you have: complete profiles are reviewed first.</p></section><p class="proto">Prototype: approve this teacher from the Admin account</p>`;
    }
    const o = overall(t), br = bestRank(t), mine = DB.slots.filter((s) => s.tc === t.id), open = DB.complaints.filter((c) => c.tid === t.id && c.status === "open").length;
    return `<p class="hello">Namaste, ${esc(t.name.split(" ")[0])}</p>
      <section class="card sage"><p class="sub">Your next class</p>${mine[0] ? `<b style="font-size:21px;display:block;margin:2px 0 8px">${esc(mine[0].t)}</b><p class="sub">${local(startOf(0, mine[0].h))} your time · ${seats(mine[0].id, 0)} students booked</p><button class="btn light" style="margin-top:14px" data-a="teach">Open teaching room</button>` : `<b style="font-size:20px;display:block;margin-top:4px">No classes yet</b><button class="btn light" style="margin-top:14px" data-a="tab" data-v="tclasses">Schedule a class</button>`}</section>
      <div class="kpis"><div class="kpi"><b>${o.a ? o.a.toFixed(2) : "New"}</b><span>${stars(o.a, 12)} ${o.n} reviews</span></div><div class="kpi"><b>${br ? "#" + br.r : "–"}</b><span>${br ? `in ${br.s} (of ${br.of})` : "Not ranked yet"}</span></div><div class="kpi"><b>${t.classes}</b><span>Classes taught</span></div><div class="kpi ${open ? "alert" : ""}"><b>${open}</b><span>Open reports</span></div></div><button class="kpi" data-a="tab" data-v="tearn"><b>${rs(sum(sessions(t.id).filter((x) => !x.paid), "pay"))}</b><span>To be paid to you ›</span></button>
      <section class="card"><b>How ranking works</b><p class="sub" style="margin-top:4px">Student ratings (more reviews = more weight), minus reports our team has confirmed. Keep your internet stable and start on time.</p></section>`;
  }
  function tclasses() {
    const t = myT(); if (t.status !== "approved") return `<div class="empty">${astha("tree", "sway")}<b>Classes open after approval</b><p class="sub">Once our team approves you, you can schedule live classes here.</p></div>`;
    const mine = DB.slots.filter((s) => s.tc === t.id), D = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    return `<button class="btn" data-a="sheet" data-v="newclass">${ic("plus", 20, 2)}Schedule a class</button>
      <div class="list">${mine.map((s) => `<article class="card cls"><div class="top"><span class="tm">${local(startOf(0, s.h))}<small>${istLabel(s.h)}</small></span><div><div class="t">${esc(s.t)}</div><div class="meta"><span class="pill soft">${s.subj}</span><span class="pill line">${s.len} min</span><span class="pill line">${s.cap} spots</span></div><p class="sub" style="margin-top:8px">${s.days.map((d) => D[d]).join(" · ")}</p></div></div><div class="foot">${(() => { const oc = openChange(s.id), ld = lastDecided(s.id), nb = upcomingBooked(s);
        return `<span class="hint">${oc ? `<span class="badge warn">${oc.type === "date" ? `Cancel ${fmtDate(new Date(oc.date + "T12:00:00Z").getTime())} requested` : "Stop requested"}</span> waiting for the team` : ld ? `<span class="badge ${ld.status === "declined" ? "bad" : "ok"}">${ld.status === "declined" ? "Team said no: please teach it" : ld.status === "sub" ? "A substitute is covering" : "Approved"}</span>` : t.away ? "Hidden while you are on a break" : `${nb} booked in the next 2 weeks`}</span>${oc ? "" : `<span class="row" style="gap:6px"><button class="chip sm" data-a="chg" data-v="${s.id}" data-k="date">Cancel a date</button><button class="chip sm danger" data-a="chg" data-v="${s.id}" data-k="series">Stop class</button></span>`}`; })()}</div></article>`).join("") || `<div class="empty">${astha("teach", "float")}<b>No classes yet</b><p class="sub">Schedule your first live class: students can book it straight away.</p></div>`}</div>`;
  }
  const chgSheet = () => { const sl = DB.slots.find((x) => x.id === S.chg.sid), f = S.f, ds = classDates(sl).filter((d) => !skipped(sl.id, d.date)), isDate = S.chg.type === "date";
    const pick = ds.find((d) => d.date === f.chdate), soon = pick && pick.at.getTime() - Date.now() < 24 * 3600e3;
    return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">${isDate ? "Cancel one date" : "Stop this class"}: ${esc(sl.t)}</b>
      <p class="sub">Students have booked this class, so the Yogenza team decides: they may find another teacher to cover, or cancel and give everyone their coin back. Until then the class stays on the timetable.</p>
      ${isDate ? `<span class="lbl">Which date?</span><div class="chips" style="flex-wrap:wrap">${ds.map((d) => `<button class="chip ${f.chdate === d.date ? "on" : ""}" data-a="chdate" data-v="${d.date}">${d.at.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })} · ${bookedOn(sl, d.off)} booked</button>`).join("")}</div>` : `<p class="hint">${upcomingBooked(sl)} students are booked in the next 2 weeks.</p>`}
      <label class="lbl">Reason (the team sees this)<textarea class="inp area" data-f="chwhy" placeholder="${isDate ? "Unwell, travelling, family matter…" : "Why the class needs to stop"}" style="min-height:70px">${esc(f.chwhy || "")}</textarea></label>
      ${soon ? '<p class="hint" style="color:var(--clay)">Less than 24 hours away: please also message the team on WhatsApp.</p>' : ""}${err1()}
      <button class="btn" data-a="chgsend">Send request</button><button class="btn ghost" data-a="closesheet">Keep the class</button></div></div>`; };
  const subSheet = () => { const c = (DB.changes || []).find((x) => x.id === S.subFor), sl = DB.slots.find((x) => x.id === c.sid), list = Object.values(DB.teachers).filter((t) => live(t) && t.id !== c.tid && t.subjects.includes(sl.subj));
    return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">${c.type === "date" ? "Who covers" : "Who takes over"} ${esc(sl.t)}?</b><p class="sub">${c.type === "date" ? `On ${fmtDate(new Date(c.date + "T12:00:00Z").getTime())}. Bookings stay as they are.` : "From now on. Bookings stay as they are."} Teachers of ${esc(sl.subj)}:</p>
      <section class="card menu">${list.map((t) => `<button class="qrow" data-a="subpick" data-t="${t.id}">${av(t)}<span><div class="t">${esc(t.name)}</div><div class="sub">${t.hariom ? "Hariom faculty · " : ""}${stars(overall(t).a, 12)}</div></span>${ic("chev", 18)}</button>`).join("") || `<p class="sub" style="padding:12px 0">No other teacher teaches ${esc(sl.subj)} yet.</p>`}</section></div></div>`; };
  const addTeacherSheet = () => { const f = S.f, sel = f.subjects || [];
    return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Add a teacher directly</b><p class="sub">For your own faculty: approved at once, no application. They get a login by email and can finish their profile and intro video later.</p>
      <label class="lbl">Full name<input class="inp" data-f="tname" value="${esc(f.tname || "")}"></label><label class="lbl">Email<input class="inp" data-f="temail" type="email" value="${esc(f.temail || "")}"></label>
      <span class="lbl">Subjects</span><div class="subjects">${SUBJECTS.map((s) => `<button class="chip ${sel.includes(s) ? "on" : ""}" data-a="asubj" data-s="${s}">${s}</button>`).join("")}</div>
      <button class="checkrow ${f.thariom !== false ? "on" : ""}" data-a="thariomtick"><span class="box">${f.thariom !== false ? ic("check", 16, 3) : ""}</span><span>Hariom faculty (ranked higher)</span></button>
      ${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="addteacher">Add teacher</button></div></div>`; };
  const classTarget = () => (S.ctid ? TT(S.ctid) : myT());
  const newClassSheet = () => { const t = classTarget(), f = S.f, D = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], days = f.days || [];
    return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><b style="font-size:19px">Schedule a live class${S.ctid ? ` for ${esc(TT(S.ctid).name)}` : ""}</b>
      <label class="lbl">Class name<input class="inp" data-f="ctitle" value="${esc(f.ctitle || "")}" placeholder="Evening Yin"></label>
      <label class="lbl">Subject<select class="inp" data-f="csubj">${t.subjects.map((s) => `<option ${f.csubj === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>
      <span class="lbl">Days</span><div class="subjects">${D.map((d, k) => `<button class="chip ${days.includes(k) ? "on" : ""}" data-a="cday" data-v="${k}">${d}</button>`).join("")}</div>
      <div class="acts"><label class="lbl">Start (India time)<select class="inp" data-f="ch">${[5, 5.5, 6, 6.5, 7, 8, 8.5, 9, 10, 10.5, 12, 12.5, 16, 17, 18, 19, 20, 21, 22, 22.5, 23].map((h) => `<option value="${h}" ${String(f.ch) === String(h) ? "selected" : ""}>${istLabel(h).replace(" IST", "")}</option>`).join("")}</select></label><label class="lbl">Length<select class="inp" data-f="clen">${[30, 45, 60, 75, 90].map((m) => `<option value="${m}" ${String(f.clen || 60) === String(m) ? "selected" : ""}>${m} min</option>`).join("")}</select></label></div>
      ${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn" data-a="addclass">Publish class</button></div></div>`; };
  function treviews() {
    const t = myT(), revs = DB.reviews.filter((r) => r.tid === t.id).sort((a, b) => b.at - a.at), comps = DB.complaints.filter((c) => c.tid === t.id).sort((a, b) => b.at - a.at);
    const sb = (c) => ({ open: '<span class="badge warn">Being checked</span>', upheld: '<span class="badge bad">Confirmed</span>', dismissed: '<span class="badge ok">Dismissed</span>' }[c.status]);
    return `${t.status === "approved" ? `<section class="card"><b>Your ranking</b><div class="list" style="margin-top:10px">${t.subjects.map((s) => { const st = stat(t, s); return `<div class="row"><span class="grow">${s}</span><span class="sub">${st.a ? st.a.toFixed(2) : "–"} · ${st.n}</span><span class="badge ${rankOf(t, s) === 1 ? "hariom" : "mute"}">#${rankOf(t, s)} of ${ranking(s).length}</span></div>`; }).join("")}</div></section>` : ""}
      <section class="card"><b>Reports about your classes</b><p class="hint" style="margin-top:2px">Only reports our team confirms lower your ranking.</p>${comps.length ? comps.map((c) => `<div class="rev"><div class="row"><b class="grow">${c.type}</b>${sb(c)}</div><p class="sub">${esc(c.cls)} · ${ago(c.at)}</p>${c.note ? `<p>${esc(c.note)}</p>` : ""}${c.asked && !c.reply && c.status === "open" ? '<p class="hint" style="color:var(--clay)">The team asked for your side before deciding.</p>' : ""}${c.reply ? `<p class="hint">Your side: “${esc(c.reply)}”</p>` : ""}${c.status === "open" ? `<button class="link" style="justify-self:start" data-a="reply" data-r="${c.id}">${c.reply ? "Edit your side" : "Add your side"}</button>` : ""}</div>`).join("") : '<p class="sub" style="margin-top:6px">No reports. Keep it up.</p>'}</section>
      <section class="card"><b>Student reviews</b>${revs.length ? revs.map((r) => `<div class="rev"><div class="row">${stars(r.stars)}<span class="sub grow">${esc(r.by)} · ${r.subj}</span><span class="hint">${ago(r.at)}</span></div>${r.text ? `<p>${esc(r.text)}</p>` : ""}</div>`).join("") : '<p class="sub" style="margin-top:6px">No reviews yet.</p>'}</section>`;
  }
  function tprofile() {
    const t = myT(), f = S.f, bio = f.bio ?? t.bio;
    const cb = (c) => ({ verified: '<span class="badge ok">Verified</span>', review: '<span class="badge warn">Checking</span>', rejected: '<span class="badge bad">Rejected</span>' }[c.status]);
    return `<section class="card row">${av(t, "lg")}<div class="grow"><b style="font-size:18px">${esc(t.name)}</b><p class="sub">${esc(me().email)}</p><div style="margin-top:6px">${statusBadge(t)}${t.away ? ' <span class="badge warn">On a break</span>' : ""}</div></div></section>
      ${t.status === "approved" ? `<button class="btn ghost" data-a="tprof" data-t="${t.id}">${ic("eye", 20)}See my public profile</button>` : ""}
      <section class="card menu">${srow("me", "Personal details", [t.city, t.langs].filter(Boolean).join(" · ") || "Name, photo, city, languages, subjects", "details")}${srow("bell", "Notifications", notifySum(me()), "notify")}${srow("eye", "Appearance", ({ system: "System", light: "Light", dark: "Dark" })[lsGet("yz-appearance") || "light"], "appearance")}${srow("globe", "Time zone", myTz(), "tz")}${t.status === "approved" ? srow("leaf", "Take a break", t.away ? "On: your classes are hidden" : "Pause your classes for a while", "away") : ""}${srow("shield", "Account and password", me().provider === "google" ? "Google sign-in" : "Email and password", "account")}</section>
      <section class="card form"><b>Bio</b><textarea class="inp area" data-f="bio" maxlength="600">${esc(bio)}</textarea><button class="btn sage sm" data-a="savebio">Save bio</button></section>
      ${videoEdit(t.video, t.id, "video2")}
      <section class="card"><div class="row"><b class="grow">Subjects</b><button class="link" data-a="set" data-v="details">Edit</button></div><div class="tags" style="margin-top:8px">${t.subjects.map((s) => `<span class="pill soft">${s}</span>`).join("")}</div></section>
      <section class="card" style="display:grid;gap:10px"><b>Certificates</b><div class="files">${t.certs.map((c) => `<div class="file"><span class="fi">${/\.pdf$/i.test(c.name) ? "PDF" : "IMG"}</span><span class="nm">${esc(c.name)}</span>${cb(c)}</div>`).join("")}</div><div class="drop">${ic("upload", 24)}<b>Add a certificate</b><input type="file" data-file="morecert" accept=".pdf,image/*" aria-label="Add certificate"></div></section>
      ${t.status === "changes" ? `<button class="btn" data-a="resubmit">Send for review again</button>` : ""}
      <section class="card menu">${srow("check", "Teaching guidelines", "What every Yogenza teacher agrees to", "rules")}${lrow("help", "Help on WhatsApp", `${HELP_WA} · the Yogenza team`, WA_LINK)}${srow("file", "Terms and privacy", "", "legal")}${row("play", "Replay the app tour", "", 'data-a="retour"')}</section>
      <button class="btn ghost" data-a="signout">${ic("out", 20)}Sign out</button>`;
  }

  function tearn() {
    const t = myT(), all = sessions(t.id).sort((a, b) => b.at - a.at), due = sum(all.filter((x) => !x.paid), "pay"), paid = sum(all.filter((x) => x.paid), "pay");
    return `<section class="card sage"><p class="sub">To be paid (weekly)</p><b style="font-size:38px;display:block">${rs(due)}</b><p class="sub">You are paid for every class you teach. More students, more pay.</p></section>
      <section class="card" style="display:grid;gap:8px"><b>How you are paid</b><p class="sub">A fixed amount for each class you teach, by how many students came:</p>${steps().map(([, v], i) => `<div class="row"><span class="grow">${stepLabel(i)} student${stepLabel(i) === "1" ? "" : "s"}</span><b>${rs(v)}</b></div>`).join("")}<p class="hint">The same whether students use coins or a plan.</p><p class="hint">Every booked class runs, even with one student. A class nobody has booked closes 30 minutes before the start, and you are told.</p></section>
      <div class="kpis"><div class="kpi"><b>${all.length}</b><span>Classes taught</span></div><div class="kpi"><b>${rs(paid)}</b><span>Already paid</span></div></div>
      <section class="card"><b>History</b>${all.map((x) => `<div class="rev"><div class="row"><span class="grow">${x.type === "topup" ? `Top-up · ${esc(x.cls)}` : `${esc(x.cls)} · ${x.students} student${x.students === 1 ? "" : "s"}`}</span><b>${rs(x.pay)}</b></div><span class="hint">${fmtDate(x.at)} · ${x.paid ? "paid" : "due"}</span></div>`).join("") || '<p class="sub" style="margin-top:6px">Teach a class to see earnings here.</p>'}</section><p class="proto">Test money</p>`;
  }
  function amoney() {
    const all = sales(), sale = sum(all, "inr"), ses = sessions(), pay = sum(ses, "pay"), due = ses.filter((x) => !x.paid);
    const gst = all.reduce((a, x) => a + (x.gst || 0), 0), fees = all.reduce((a, x) => a + toInr(x.fee || 0, x.cur), 0);
    const by = {}; due.forEach((x) => (by[x.tid] = (by[x.tid] || 0) + x.pay));
    const f = S.f, P = DB.plans, inp = (k, v) => `<input class="inp" style="height:40px;padding:0 10px" data-f="${k}" inputmode="decimal" value="${esc(f[k] ?? v)}">`;
    const earn = (x, cur) => `<span class="badge mute">${money(perClass(x, cur), cur)} → ${rs(netInr(perClass(x, cur), cur))}</span>`;
    const live = P.list.filter((x) => !x.retired), mix = all.filter((x) => plan(x.item)), avg = mix.length ? mix.reduce((a, x) => a + netInr(perClass(plan(x.item), x.cur), x.cur), 0) / mix.length : 250;
    return `<section class="card sage"><p class="sub">Money received (test, in ₹; $ at ₹${P.rate})</p><b style="font-size:38px;display:block">${rs(sale)}</b><p class="sub">${all.length} payments · ${all.filter((x) => x.cur && x.cur !== "INR").length} from abroad</p></section>
      <div class="kpis"><div class="kpi"><b>${rs(pay)}</b><span>Teacher earnings</span></div><div class="kpi"><b>${rs(gst)}</b><span>GST inside Indian sales</span></div><div class="kpi"><b>${rs(fees)}</b><span>Razorpay / PayPal fees</span></div><div class="kpi"><b>${rs(sale - gst - fees - pay)}</b><span>Left for Yogenza*</span></div></div>
      <p class="hint">*Before video, hosting and ads. Foreign sales carry no GST once the school's LUT is filed. Teachers are paid per class taught, weekly.</p>
      <p class="sec">Payouts due</p><section class="card menu">${Object.entries(by).map(([tid, v]) => `<div class="qrow">${av(TT(tid))}<span><div class="t">${esc(TT(tid).name)}</div><div class="sub">${rs(v)}</div></span><button class="btn sm sage" style="width:auto;padding:0 16px" data-a="payout" data-t="${tid}">Mark paid</button></div>`).join("") || '<p class="sub" style="padding:14px 0">Nothing due.</p>'}</section>
      <p class="sec">What one student brings per class</p><section class="card"><p class="hint">Price per class → what the school keeps after GST and the payment fee.</p>${live.map((x) => `<div class="rev"><div class="row" style="flex-wrap:wrap;gap:6px"><b class="grow">${x.name}</b>${earn(x, "INR")}${earn(x, "USD")}</div></div>`).join("")}</section>
      <p class="sec">Profit check: the worst case</p><section class="card"><p class="hint">For each plan: what the school keeps per student per class after the teacher (${tierText()}) and video, if EVERY student were on that plan and came to EVERY class, in any class size. All must stay above zero.</p>
        ${live.map((x) => { const w = planWorst(x), ok = w > 0; return `<div class="row" style="gap:8px;padding:7px 0;border-top:1px solid var(--line)"><span class="grow" style="font-size:14px">${x.name}${x.hidden ? ' <span class="badge mute">hidden</span>' : ""}</span><span class="hint">${rs(keepPerClass(x))} in</span><span class="badge ${ok ? "ok" : "bad"}">${ok ? "+" : ""}${rs(w)}</span></div>`; }).join("")}</section>
      <p class="sec">Worst case for a month, after every bill</p><section class="card"><p class="hint">Every student on the cheapest-per-class plan (${rs(Math.min(...live.filter(shown).map(keepPerClass)))} a class) using every class. Monthly bills (video service, hosting, domain): <b>${rs(P.fixed)}</b>.</p>
        ${(() => { const k = Math.min(...live.filter(shown).map(keepPerClass)), V = P.video, per = (n) => k * n - payVal(k * n, n) - V - V * n, slots = DB.slots.reduce((a, x) => a + x.days.filter((d) => d >= 1 && d <= 6).length, 0) * 26 / 6;
          return `<div class="row" style="gap:8px"><span class="hint" style="width:62px">Students</span><span class="hint grow">Per class</span><span class="hint grow">${Math.round(slots)} classes a month</span><span class="hint grow">Covers bills after</span></div>${[1, 2, 3, 5, 10, 20, 30].map((n) => { const pc = per(n), m = pc * slots - P.fixed; return `<div class="row" style="gap:8px;padding:6px 0;border-top:1px solid var(--line)"><b style="width:62px">${n}</b><span class="grow">${rs(pc)}</span><b class="grow" style="color:${m >= 0 ? "var(--sage)" : "var(--clay)"}">${rs(m)}</b><span class="grow">${Math.ceil(P.fixed / pc)} classes</span></div>`; }).join("")}`; })()}</section>
      <p class="sec">A class with…</p><section class="card"><p class="hint">Using your recent sales mix: about ${rs(avg)} per student per class.</p><div class="row" style="gap:8px;margin-top:8px"><span class="hint" style="width:70px">Students</span><span class="hint grow">Brings in</span><span class="hint grow">Teacher</span><span class="hint grow">School keeps</span></div>${[1, 2, 3, 5, 10, 12, 15, 20, 25, 30].map((n) => { const inn = n * avg, t = payVal(inn, n); return `<div class="row" style="gap:8px;padding:6px 0;border-top:1px solid var(--line)"><b style="width:70px">${n}</b><span class="grow">${rs(inn)}</span><span class="grow">${rs(t)}</span><b class="grow" style="color:${inn - t >= 0 ? "var(--sage)" : "var(--clay)"}">${rs(inn - t)}</b></div>`; }).join("")}</section>
      <p class="sec">Teacher pay per class</p><section class="card" style="display:grid;gap:10px"><p class="hint">${tierText()}. No class is ever cancelled; above the last step, every extra student's money is the school's.</p>
        <div class="row" style="gap:8px"><span class="grow hint">From this many students</span><span class="hint" style="width:96px">Pay (₹)</span></div>
        ${P.pay.steps.map(([m, v], i) => `<div class="row" style="gap:8px"><span class="grow">${i === 0 ? '<b>1</b> <span class="hint">(any class)</span>' : `<span style="display:inline-block;width:84px">${inp("st-" + i, m)}</span>`}</span><span style="width:96px">${inp("sp-" + i, v)}</span></div>`).join("")}
        <div class="row" style="gap:8px"><span class="grow" style="font-size:14px">Monthly bills (₹)</span><span style="width:96px">${inp("py-fixed", P.fixed)}</span></div>
        <button class="btn sage sm" data-a="savetiers">Save teacher pay</button></section>
      <p class="sec">Prices</p><section class="card" style="display:grid;gap:10px"><div class="row" style="gap:8px"><span class="grow hint">Plan</span><span class="hint" style="width:84px">₹ India</span><span class="hint" style="width:84px">$ Abroad</span></div>
        ${live.map((x) => `<div class="row" style="gap:8px"><span class="grow" style="font-size:14px">${x.name} <button class="link" style="font-size:12px" data-a="planhide" data-v="${x.id}">${x.hidden ? "show" : "hide"}</button></span><span style="width:84px">${inp("pi-" + x.id, x.INR)}</span><span style="width:84px">${inp("pu-" + x.id, x.USD)}</span></div>`).join("")}
        <div class="row" style="gap:8px"><span class="grow" style="font-size:14px">Replays add-on (month)</span><span style="width:84px">${inp("pi-replay", P.replay.INR)}</span><span style="width:84px">${inp("pu-replay", P.replay.USD)}</span></div>
        <div class="row" style="gap:8px"><span class="grow" style="font-size:14px">Razorpay fee % (incl. GST on fee)</span><span style="width:84px">${inp("fi", P.fee.INR)}</span><span style="width:84px">${inp("fu", P.fee.USD)}</span></div>
        <div class="row" style="gap:8px"><span class="grow" style="font-size:14px">PayPal % and fixed $</span><span style="width:84px">${inp("fp", P.fee.PP)}</span><span style="width:84px">${inp("fx", P.fee.PPFIX)}</span></div>
        ${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}<button class="btn sage sm" data-a="saveprices">Save prices</button><p class="hint">New prices apply to new purchases only.</p></section>
      <p class="sec">Recent payments</p><section class="card">${all.sort((a, b) => b.at - a.at).slice(0, 12).map((x) => `<div class="rev"><div class="row"><span class="grow">${esc(x.who)} · ${x.item === "replay" ? "Replays" : itemOf(x.item).name}</span><b>${money(x.amount, x.cur || "INR")}</b></div><span class="hint">${ago(x.at)} · ${x.ref}${x.cur && x.cur !== "INR" ? " · " + x.cur : ""}</span></div>`).join("")}</section>`;
  }

  // ===================================================================== ADMIN
  const apps = () => Object.values(DB.teachers).filter((t) => t.status === "pending" || t.status === "changes").sort((a, b) => b.applied - a.applied);
  const openReps = () => DB.complaints.filter((c) => c.status === "open").sort((a, b) => b.at - a.at);
  function aover() {
    const all = Object.values(DB.teachers), appr = all.filter(live), studs = DB.students + DB.users.filter((u) => u.role === "student").length - 1;
    const rated = appr.map(overall).filter((o) => o.n), avg = rated.reduce((a, o) => a + o.a * o.n, 0) / Math.max(1, rated.reduce((a, o) => a + o.n, 0));
    return `<p class="hello">Namaste. Here is Yogenza today.</p>
      <div class="kpis"><button class="kpi ${apps().length ? "alert" : ""}" data-a="atab" data-v="apps"><b>${apps().length}</b><span>Applications waiting</span></button><button class="kpi ${openReps().length ? "alert" : ""}" data-a="tab" data-v="areports"><b>${openReps().length}</b><span>Open reports</span></button><div class="kpi"><b>${studs.toLocaleString()}</b><span>Students</span></div><div class="kpi"><b>${appr.length}</b><span>Live teachers</span></div><div class="kpi"><b>${DB.slots.reduce((a, s) => a + s.days.length, 0)}</b><span>Classes this week</span></div><div class="kpi"><b>${avg.toFixed(2)}</b><span>Average rating</span></div></div>
      <p class="sec">Needs you</p><section class="card menu">${(DB.changes || []).filter((c) => c.status === "open").map((c) => { const sl = DB.slots.find((x) => x.id === c.sid), t = TT(c.tid); if (!sl || !t) return "";
        const nb = c.type === "date" ? bookedOn(sl, classDates(sl).find((d) => d.date === c.date)?.off ?? 0) : upcomingBooked(sl);
        return `<div class="qrow" style="grid-template-columns:auto 1fr">${av(t)}<span><div class="t">${esc(t.name)} asks to ${c.type === "date" ? `cancel ${esc(sl.t)} on ${fmtDate(new Date(c.date + "T12:00:00Z").getTime())}` : `stop ${esc(sl.t)}`}</div><div class="sub">${nb} booked · “${esc(c.reason)}” · ${ago(c.at)}</div>
          <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="chip on" data-a="chgsub" data-v="${c.id}">${c.type === "date" ? "Find a substitute" : "Give to another teacher"}</button><button class="chip" data-a="chgok" data-v="${c.id}">${c.type === "date" ? "Cancel and refund" : "Stop and refund"}</button><button class="chip" data-a="chgno" data-v="${c.id}">Say no</button></div></span></div>`; }).join("")}${apps().map((t) => `<button class="qrow" data-a="app" data-t="${t.id}">${av(t)}<span><div class="t">${esc(t.name)}</div><div class="sub">Teacher application · ${ago(t.applied)}</div></span>${statusBadge(t)}</button>`).join("")}${certQueue().map((r) => `<div class="qrow" style="grid-template-columns:auto 1fr"><span class="av ini">${ini(r.u.name)}</span><span><div class="t">${esc(r.u.name)}: practical video</div><div class="sub">${esc(r.c.title)} · ${esc(r.m.practical.name)}</div><div class="row" style="gap:8px;margin-top:8px"><button class="chip on" data-a="certok" data-u="${r.u.id}" data-c="${r.c.id}">Approve and issue certificate</button><button class="chip" data-a="certredo" data-u="${r.u.id}" data-c="${r.c.id}">Ask to redo</button></div></span></div>`).join("")}${openReps().map((c) => `<button class="qrow" data-a="report" data-r="${c.id}">${av(TT(c.tid))}<span><div class="t">${c.type}</div><div class="sub">${esc(TT(c.tid).name)} · ${ago(c.at)}</div></span><span class="badge warn">Report</span></button>`).join("") || ((DB.changes || []).some((c) => c.status === "open") ? "" : '<p class="sub" style="padding:14px 0">All clear.</p>')}</section>`;
  }
  function ateachers() {
    const seg = `<div class="seg"><button class="${S.aseg === "apps" ? "on" : ""}" data-a="aseg" data-v="apps">Applications${apps().length ? `<span class="n">${apps().length}</span>` : ""}</button><button class="${S.aseg === "all" ? "on" : ""}" data-a="aseg" data-v="all">All</button><button class="${S.aseg === "rank" ? "on" : ""}" data-a="aseg" data-v="rank">Ranking</button></div>`;
    if (S.aseg === "rank") return seg + teachersRank(true);
    if (S.aseg === "all") return seg + `<button class="btn sage" data-a="sheet" data-v="addteacher">${ic("plus", 20, 2)}Add a teacher directly</button><section class="card menu">${Object.values(DB.teachers).filter((t) => t.status !== "draft").sort((a, b) => a.name.localeCompare(b.name)).map((t) => { const o = overall(t); return `<button class="qrow" data-a="tadmin" data-t="${t.id}">${av(t)}<span><div class="t">${esc(t.name)}${t.hariom ? " · Hariom" : ""}</div><div class="sub">${o.a ? o.a.toFixed(2) : "–"} ★ · ${upheld(t)} confirmed reports</div></span>${statusBadge(t)}</button>`; }).join("")}</section>`;
    return seg + (apps().length ? `<section class="card menu">${apps().map((t) => `<button class="qrow" data-a="app" data-t="${t.id}">${av(t)}<span><div class="t">${esc(t.name)}</div><div class="sub">${t.subjects.join(", ")} · ${t.certs.length} certificates · ${ago(t.applied)}</div></span>${statusBadge(t)}</button>`).join("")}</section>` : `<div class="empty">${astha("child", "float")}<b>No applications waiting</b><p class="sub">New teachers apply through the teacher sign-up link in your ads.</p></div>`);
  }
  function appView() {
    const t = TT(S.tid), f = S.f, allOk = t.certs.every((c) => c.status === "verified");
    return `<div class="full page"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><span class="roletag">Teacher application</span>
      <section class="card row">${av(t, "lg")}<div class="grow"><b style="font-size:19px">${esc(t.name)}</b><p class="sub">${esc(t.city)} · ${esc(t.langs)}</p><div style="margin-top:6px">${statusBadge(t)}</div></div></section>
      <section class="card"><div class="kv"><div><b>${esc(String(t.years || "–"))}</b><span>years</span></div><div><b>${t.subjects.length}</b><span>subjects</span></div><div><b>${fmtDate(t.applied)}</b><span>applied</span></div></div><div class="tags" style="margin-top:12px">${t.subjects.map((s) => `<span class="pill soft">${s}</span>`).join("")}</div><p class="sub" style="margin-top:8px">Yoga Alliance: ${t.ya ? esc(t.ya) : "not registered"}</p>${t.phone ? `<p class="sub">WhatsApp: ${esc(t.phone)}</p>` : ""}</section>
      <section class="card" style="display:grid;gap:10px"><b>Bio and intro video</b>${t.video ? videoShow(t) : '<p class="hint">No intro video (optional).</p>'}<p class="sub">${esc(t.bio)}</p></section>
      <section class="card" style="display:grid;gap:10px"><b>Certificates</b><p class="hint">Open each one, check it with the issuing school, then mark it verified.</p>${t.certs.map((c, k) => `<div class="file"><span class="fi">${/\.pdf$/i.test(c.name) ? "PDF" : "IMG"}</span><span><div class="nm">${esc(c.name)}</div><button class="link" data-a="opencert" data-n="${esc(c.name)}">Open</button></span><button class="badge ${c.status === "verified" ? "ok" : "mute"}" data-a="vcert" data-k="${k}">${c.status === "verified" ? "✓ Verified" : "Mark verified"}</button></div>`).join("")}</section>
      <section class="card form"><b>Note to the teacher</b><textarea class="inp area" data-f="anote" style="min-height:80px" placeholder="Needed for 'Request changes' or 'Reject'">${esc(f.anote || "")}</textarea>${S.err ? `<p class="err">${esc(S.err)}</p>` : ""}</section>
      <button class="btn sage" data-a="approve" ${allOk ? "" : "disabled"}>${allOk ? "Approve teacher" : "Verify every certificate to approve"}</button>
      <div class="acts"><button class="btn ghost sm" data-a="changes">Request changes</button><button class="btn danger sm" data-a="reject">Reject</button></div></div>`;
  }
  function tadminView() {
    const t = TT(S.tid), comps = DB.complaints.filter((c) => c.tid === t.id).sort((a, b) => b.at - a.at), o = overall(t);
    return `<div class="full page"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><span class="roletag">Teacher · admin view</span>
      <section class="card row">${av(t, "lg")}<div class="grow"><b style="font-size:19px">${esc(t.name)}</b><p class="sub">${esc(t.city)}</p><div style="margin-top:6px">${statusBadge(t)}</div></div></section>
      <div class="kv"><div><b>${o.a ? o.a.toFixed(2) : "–"}</b><span>${o.n} reviews</span></div><div><b>${upheld(t)}</b><span>confirmed reports</span></div><div><b>${reliability(t)}%</b><span>reliable</span></div></div>
      <section class="card"><b>Score per subject</b>${t.subjects.map((s) => `<div class="row" style="margin-top:10px"><span class="grow">${s}</span><b>${score(t, s)}</b><span class="badge mute">#${rankOf(t, s) || "–"}</span></div>`).join("")}<p class="hint" style="margin-top:10px">Rating (weighted by number of reviews) − confirmed reports per 100 classes + Hariom faculty bonus + your boost.</p></section>
      <section class="card" style="display:grid;gap:12px"><div class="row"><span class="grow"><b>Hariom faculty</b><div class="sub">Ranked higher by default (+8)</div></span><button class="tog ${t.hariom ? "on" : ""}" data-a="hariom" aria-label="Hariom faculty"></button></div>
        <div><b>Manual boost</b><div class="sub">For special cases. Every change is logged.</div><div class="boost" style="margin-top:8px"><button data-a="boost" data-v="-1" aria-label="Lower">−</button><b>${t.boost > 0 ? "+" : ""}${t.boost || 0}</b><button data-a="boost" data-v="1" aria-label="Raise">+</button></div></div></section>
      <section class="card"><b>Reports</b>${comps.map((c) => `<button class="rev" style="width:100%;text-align:left" data-a="report" data-r="${c.id}"><div class="row"><b class="grow">${c.type}</b><span class="badge ${c.status === "upheld" ? "bad" : c.status === "open" ? "warn" : "ok"}">${c.status === "upheld" ? "Confirmed" : c.status === "open" ? "Open" : "Dismissed"}</span></div><span class="sub">${esc(c.cls)} · ${ago(c.at)} · ${esc(c.by)}</span></button>`).join("") || '<p class="sub" style="margin-top:6px">None.</p>'}</section>
      ${live(t) ? `<button class="btn sm" data-a="classfor" data-t="${t.id}">${ic("plus", 18, 2)}Schedule a class for ${esc(t.name.replace(/^Yogi(ni)? /, "").split(" ")[0])}</button>` : ""}
      <div class="acts"><button class="btn ghost sm" data-a="tprof" data-t="${t.id}">Public profile</button><button class="btn ${t.suspended ? "sage" : "danger"} sm" data-a="suspend">${t.suspended ? "Resume teacher" : "Pause teacher"}</button></div></div>`;
  }
  function areports() {
    const list = DB.complaints.filter((c) => (S.rseg === "open" ? c.status === "open" : c.status !== "open")).sort((a, b) => b.at - a.at);
    return `<div class="seg"><button class="${S.rseg === "open" ? "on" : ""}" data-a="rseg" data-v="open">Open${openReps().length ? `<span class="n">${openReps().length}</span>` : ""}</button><button class="${S.rseg === "closed" ? "on" : ""}" data-a="rseg" data-v="closed">Decided</button></div>
      <p class="tz">A report only lowers a teacher's ranking once you confirm it.</p>
      ${list.length ? `<section class="card menu">${list.map((c) => `<button class="qrow" data-a="report" data-r="${c.id}">${av(TT(c.tid))}<span><div class="t">${c.type}</div><div class="sub">${esc(TT(c.tid).name)} · ${esc(c.cls)} · ${ago(c.at)}</div></span><span class="badge ${c.status === "upheld" ? "bad" : c.status === "open" ? "warn" : "ok"}">${c.status === "upheld" ? "Confirmed" : c.status === "open" ? "Open" : "Dismissed"}</span></button>`).join("")}</section>` : `<div class="empty">${astha("rest", "float")}<b>Nothing here</b></div>`}`;
  }
  function reportView() {
    const c = DB.complaints.find((x) => x.id === S.rid), t = TT(c.tid);
    return `<div class="full page"><button class="x" data-a="close" aria-label="Close">${ic("x", 24, 2)}</button><span class="roletag">Report</span><b class="pt">${c.type}</b>
      <section class="card" style="display:grid;gap:8px"><div class="row">${av(t)}<b class="grow">${esc(t.name)}</b><button class="link" data-a="tadmin" data-t="${t.id}">Teacher</button></div><p class="sub">Class: ${esc(c.cls)}</p><p class="sub">From: ${esc(c.by)} · ${new Date(c.at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p>${c.note ? `<p>“${esc(c.note)}”</p>` : ""}${c.reply ? `<div class="card" style="background:var(--canvas);box-shadow:none"><b>Teacher's side</b><p class="sub" style="margin-top:4px">“${esc(c.reply)}”</p></div>` : ""}</section>
      <section class="card"><b>Before deciding</b><p class="sub" style="margin-top:4px">Check the class recording and whether other students reported the same thing. If only one student had trouble, it is usually their own internet.</p><p class="sub" style="margin-top:6px">Other reports in this class: ${DB.complaints.filter((x) => x.tid === c.tid && x.cls === c.cls && x.id !== c.id && Math.abs(x.at - c.at) < 2 * 3600e3).length}</p></section>
      ${c.status === "open" ? `<button class="btn" data-a="uphold">Confirm: the teacher was at fault</button><button class="btn ghost" data-a="dismiss">Dismiss: not the teacher's fault</button>${c.asked ? '<p class="hint" style="text-align:center">Asked the teacher for their side.</p>' : `<button class="btn ghost sm" data-a="askt">Ask the teacher first</button>`}` : `<section class="card"><b>Decided: ${c.status === "upheld" ? "confirmed" : "dismissed"}</b><button class="link" data-a="reopen">Reopen</button></section>`}</div>`;
  }
  function ateam() {
    const u = me();
    return `<section class="card row"><span class="av lg ini">YA</span><div><b style="font-size:18px">${esc(u.name)}</b><p class="sub">${esc(u.email)} · ${u.title || "Admin"}</p></div></section>
      <p class="sec">Team</p><section class="card menu">${DB.users.filter((x) => x.role === "admin").map((x) => `<div class="qrow"><span class="av ini">${ini(x.name)}</span><span><div class="t">${esc(x.name)}</div><div class="sub">${esc(x.email)}</div></span><span class="badge hariom">${x.title || "Admin"}</span></div>`).join("")}<button class="qrow" data-a="sheet" data-v="invite"><span class="av ini">${ic("plus", 20)}</span><span><div class="t">Invite a team member</div><div class="sub">Admin, Support or Reviewer</div></span><span></span></button></section>
      <section class="card menu">${srow("users", "All users", `${DB.users.length} accounts · search, reset password, close`, "users")}${srow("bell", "Notifications", "Applications and reports", "notify")}${srow("eye", "Appearance", ({ system: "System", light: "Light", dark: "Dark" })[lsGet("yz-appearance") || "light"], "appearance")}${srow("shield", "Account and password", "", "account")}${row("play", "Replay the app tour", "", 'data-a="retour"')}${row("trash", "Reset demo data", "Back to the starting sample data", 'data-a="reset"')}</section>
      <button class="btn ghost" data-a="signout">${ic("out", 20)}Sign out</button>`;
  }

  // ===================================================================== tour
  function tour(u) {
    const steps = TOURS[u.role], i = S.tourI, [tab, title, text] = steps[i];
    return `<div class="tour"><div class="tc">${astha(i === 0 ? (u.role === "teacher" ? "teach" : "hello") : ({ today: "diya", schedule: "calendar", library: "scroll", progress: "glow", me: "hand", thome: "warrior", tclasses: "calendar", treviews: "heart", tprofile: "scroll", aover: "hello", ateachers: "tree", areports: "oops", ateam: "hand" })[tab] || "lotus", "pop float")}<span class="roletag">${u.role === "admin" ? "Admin" : u.role === "teacher" ? "Teacher" : "Student"} tour · ${i + 1} of ${steps.length}</span><h3>${title}</h3><p class="sub">${text}</p>${tab ? `<p class="hint">↓ ${TITLES[tab]} in the bar below</p>` : ""}
      <div class="dots">${steps.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</div><div class="acts"><button class="btn ghost sm" data-a="tourskip">Skip</button><button class="btn sm" data-a="tournext">${i === steps.length - 1 ? "Let's begin" : "Next"}</button></div></div></div>`;
  }

  // ===================================================================== render
  let stream = null, cueStart = 0, lastHtml = null;
  // Update the screen in place: only nodes that changed are touched. Live videos and the whiteboard
  // ([data-lk-v], [data-lk-board]) are never rebuilt, so they don't flash while chat or ink arrives.
  function morphKids(a, b) {
    const bs = [...b.childNodes];
    bs.forEach((bn, i) => { const an = a.childNodes[i]; if (!an) a.appendChild(bn); else if (an.nodeType !== bn.nodeType || an.nodeName !== bn.nodeName) a.replaceChild(bn, an); else morphNode(an, bn); });
    while (a.childNodes.length > bs.length) a.removeChild(a.lastChild);
  }
  function morphNode(a, b) {
    if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
    const tag = a.nodeName;
    if (tag === "TEXTAREA") { if (a.value !== b.value) a.value = b.value; return; }
    if (tag === "INPUT") { if (a.type !== "file" && a.value !== (b.getAttribute("value") || "")) a.value = b.getAttribute("value") || ""; return; }
    if (tag === "VIDEO" && a.srcObject) return;
    if ((a.hasAttribute("data-lk-v") || a.hasAttribute("data-lk-board") || a.hasAttribute("data-keep")) && a.firstChild) return; // filled by YZLive.mount / the lesson player
    morphKids(a, b);
    if (tag === "SELECT") { const o = [...b.options].findIndex((x) => x.hasAttribute("selected")); if (o >= 0 && a.selectedIndex !== o) a.selectedIndex = o; }
  }
  // ===================================================================== lesson player
  // Ported from hariomonlineyogaclasses.com components/ui/VideoPlayer.tsx: big play button, buffering spinner,
  // error + retry, auto-hiding controls, scrub with buffered bar and time tip, volume, speed menu 0.5-2x,
  // full screen, keyboard shortcuts, tap to reveal, play next on end; genuine-watch tracking from CoursePlayer.tsx.
  // DEMO source = the school's YouTube lectures through the IFrame API; the real build drives a <video> with
  // encrypted HLS from our own storage through the same controls.
  const YP = { p: null, lid: null, timer: null, speed: 1, muted: false, playing: false, buffering: false, err: false, cur: 0, dur: 0, buf: 0, last: 0, hide: false, hideT: null, menu: false, fs: false, autoplay: false, lastSave: 0 };
  const ytLib = () => window.YT && window.YT.Player ? Promise.resolve() : new Promise((res) => { if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) { const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc); } const t = setInterval(() => { if (window.YT && window.YT.Player) { clearInterval(t); res(); } }, 150); });
  const fmtT = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60); return h ? `${h}:${String(mm).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${mm}:${String(s % 60).padStart(2, "0")}`; };
  const vp = () => document.querySelector("[data-vp]");
  function vpState() { // reflect YP into the DOM without a full re-render (render() writes the same classes)
    const el = vp(); if (!el) return;
    el.classList.toggle("playing", YP.playing); el.classList.toggle("buffering", YP.buffering); el.classList.toggle("err", YP.err); el.classList.toggle("hidectl", YP.hide && YP.playing); el.classList.toggle("menuopen", YP.menu);
    const pp = el.querySelector(".vpp"); if (pp) { pp.innerHTML = ic(YP.playing ? "pause" : "play", 20, 2.4); pp.setAttribute("aria-label", YP.playing ? "Pause" : "Play"); }
    const tm = el.querySelector(".vtime"); if (tm) tm.textContent = `${fmtT(YP.cur)} / ${fmtT(YP.dur)}`;
    if (!YP.scrubbing) { const pl = el.querySelector(".vplayed"); if (pl) pl.style.width = `${YP.dur ? (YP.cur / YP.dur) * 100 : 0}%`; }
    const bf = el.querySelector(".vbuf"); if (bf) bf.style.width = `${YP.buf * 100}%`;
  }
  function showCtl() { YP.hide = false; vpState(); clearTimeout(YP.hideT); YP.hideT = setTimeout(() => { if (YP.playing && !YP.menu && !YP.scrubbing) { YP.hide = true; vpState(); } }, 2800); }
  function flushWatch() { if (YP.lid) save(); }
  function playerSync() {
    const box = document.querySelector(".ytbox[data-keep]");
    if (!box) { if (YP.p) { flushWatch(); try { YP.p.destroy(); } catch {} YP.p = null; YP.lid = null; clearInterval(YP.timer); YP.playing = false; } return; }
    if (YP.lid === box.dataset.keep && box.firstChild) return;
    if (YP.p) { flushWatch(); try { YP.p.destroy(); } catch {} YP.p = null; clearInterval(YP.timer); }
    YP.lid = box.dataset.keep; YP.playing = false; YP.err = false; YP.buffering = true; YP.menu = false; YP.hide = false;
    const lid = YP.lid, [cid] = lid.split("-"), m = myCourse(me(), cid), w = watchOf(m, lid);
    const start = w.dur && w.pos > w.dur - 5 ? 0 : Math.floor(w.pos || 0); // finished last time: start again
    YP.cur = start; YP.dur = w.dur || 0; YP.last = start; YP.buf = 0;
    YP.errMsg = "";
    const ready = () => { YP.buffering = false; try { YP.p.setPlaybackRate(YP.speed); if (YP.muted) YP.p.mute(); YP.dur = YP.p.getDuration() || YP.dur; } catch {} YP.autoplay = false;
      const m2 = myCourse(me(), cid); if (m2 && YP.dur) { m2.watch = m2.watch || {}; const w2 = (m2.watch[lid] = m2.watch[lid] || { sec: 0, pos: start, dur: 0 }); if (!w2.dur) { w2.dur = YP.dur; save(); render(); return; } } vpState(); };
    const failed = (msg) => { YP.err = true; YP.errMsg = msg || ""; YP.buffering = false; YP.playing = false; vpState(); const t = document.querySelector(".verrt"); if (t) t.textContent = msg || "This video couldn't be loaded."; };
    const stateIs = (code) => { YP.playing = code === 1; YP.buffering = code === 3; if (code === 1) showCtl(); else { YP.hide = false; } vpState(); if (code === 0) onEnded(); };
    if (box.dataset.real) { // a real lesson: ask our Worker for a short-lived CloudFront signed URL, then play it in a native <video>
      box.innerHTML = ""; vpState();
      fetch("/api/video", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lesson: box.dataset.real, code: lsGet("yz-videocode") || "" }) })
        .then((r) => r.json().catch(() => ({})).then((j) => ({ ok: r.ok, j })))
        .then(({ ok, j }) => { if (YP.lid !== lid) return;
          if (!ok || !j.url) return failed(j.error === "need_code" ? (lsGet("yz-videocode") ? "That video code isn't right. Tap Video code to try again." : "Videos are private while Yogenza is being tested. Enter the video code to watch.") : j.error === "locked" ? (m ? "This test version can't check purchases on the server yet, so only free previews stream. The team can open every lesson with the test code." : "This lesson opens once you own the course. Free preview lessons play now.") : j.error === "not_configured" ? "The video library is not connected yet." : j.error === "no_video" ? "This lesson has no video yet." : "This video couldn't be loaded.");
          const v = document.createElement("video"); v.setAttribute("playsinline", ""); v.setAttribute("controlsList", "nodownload noremoteplayback"); v.disablePictureInPicture = true; v.preload = "metadata"; v.src = j.url;
          box.appendChild(v); YP.p = nativePlayer(v, stateIs);
          v.addEventListener("loadedmetadata", () => { if (start) v.currentTime = start; ready(); if (YP.autoplay) YP.p.playVideo(); }, { once: true });
          v.addEventListener("error", () => failed("This video couldn't be loaded. Check your connection and try again."));
          clearInterval(YP.timer); YP.timer = setInterval(tick, 250); })
        .catch(() => failed("No connection. Try again when you are online."));
      return;
    }
    box.innerHTML = '<div id="ytp"></div>'; vpState();
    ytLib().then(() => { if (YP.lid !== lid) return;
      YP.p = new YT.Player("ytp", { host: "https://www.youtube-nocookie.com", videoId: box.dataset.vid, playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, modestbranding: 1, playsinline: 1, cc_load_policy: 0, start, autoplay: YP.autoplay ? 1 : 0 },
        events: { onReady: ready, onError: () => failed(), onStateChange: (e) => stateIs(e.data) } });
      clearInterval(YP.timer); YP.timer = setInterval(tick, 250); });
  }
  // a native <video> wearing the same small API as the YouTube player, so every control, the watch rule and resume work alike
  function nativePlayer(v, onState) {
    const st = () => (v.ended ? 0 : v.paused ? 2 : v.readyState < 3 ? 3 : 1);
    for (const e of ["play", "playing", "pause", "waiting", "ended", "canplay"]) v.addEventListener(e, () => onState(st()));
    return { getCurrentTime: () => v.currentTime, getDuration: () => (isFinite(v.duration) ? v.duration : 0), seekTo: (t) => { v.currentTime = t; }, playVideo: () => { v.play().catch(() => {}); }, pauseVideo: () => v.pause(), getPlayerState: st,
      setPlaybackRate: (r) => { v.playbackRate = r; }, mute: () => { v.muted = true; }, unMute: () => { v.muted = false; }, getVolume: () => v.volume * 100, setVolume: (x) => { v.volume = Math.max(0, Math.min(1, x / 100)); },
      getVideoLoadedFraction: () => { try { return v.buffered.length && v.duration ? v.buffered.end(v.buffered.length - 1) / v.duration : 0; } catch { return 0; } },
      destroy: () => { try { v.pause(); v.removeAttribute("src"); v.load(); } catch {} v.remove(); } };
  }
  function tick() {
    if (!YP.p || !YP.p.getCurrentTime) return; let cur = 0, dur = 0;
    try { cur = YP.p.getCurrentTime(); dur = YP.p.getDuration(); YP.buf = YP.p.getVideoLoadedFraction() || 0; } catch { return; }
    const delta = cur - YP.last; YP.last = cur; YP.cur = cur; if (dur) YP.dur = dur; vpState();
    const u = me(); if (!u || !YP.playing || YP.scrubbing) return;
    if (!(delta > 0 && delta <= MAX_DELTA)) return; // a seek, a stall or a throttled tab: not watched
    const L = (u.learn = u.learn || { days: {}, goal: 120 }), d = isoDay(Date.now()); L.days[d] = (L.days[d] || 0) + delta / (YP.speed || 1);
    const [cid] = YP.lid.split("-"), m = myCourse(u, cid); if (!m) return; // previews record nothing
    m.watch = m.watch || {}; const w = (m.watch[YP.lid] = m.watch[YP.lid] || { sec: 0, pos: 0, dur: 0 });
    w.dur = dur || w.dur; w.pos = cur; w.sec = Math.min(w.dur || Infinity, w.sec + delta);
    const bar = document.querySelector(".linfo .lprog i"), num = document.querySelector(".linfo .lprog b"), p2 = watchPct(m, YP.lid); if (bar) bar.style.width = `${p2}%`; if (num) num.textContent = `${p2}%`;
    if (w.dur > 0 && w.sec / w.dur >= COMPLETE_RATIO && !m.done.includes(YP.lid)) { m.done.push(YP.lid); save(); toast("Lesson complete ✓"); render(); maybeReview(cid); return; }
    if (Date.now() - YP.lastSave > 15000) { YP.lastSave = Date.now(); save(); } // heartbeat, as on the old site
  }
  function onEnded() { flushWatch(); const [cid] = YP.lid.split("-"), c = course(cid), m = myCourse(me(), cid), ls = lessonsOf(c), k = ls.findIndex((l) => l.id === YP.lid), nx = ls.slice(k + 1).find((x) => m || x.preview);
    if (nx && S.layer === "lesson") { YP.autoplay = true; S.lid = nx.id; S.f.note = undefined; render(); toast(`Up next: ${nx.title}`); } }
  function maybeReview(cid) { const u = me(), c = course(cid), m = myCourse(u, cid); if (m && coursePct(u, c) >= 50 && !m.reviewed && !m.revDismissed && !S.sheet) { S.rcid = cid; S.f.cstars = 0; S.f.ctext = ""; S.sheet = "creview"; render(); } }
  const creviewSheet = () => { const c = course(S.rcid), f = S.f; return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop style="text-align:center"><div class="grab"></div>${astha("heart", "pop", "width:96px;margin:0 auto")}<b style="font-size:19px">Halfway there! How is ${esc(c.title)} so far?</b>
    <div class="rate">${[1, 2, 3, 4, 5].map((i) => `<button class="${(f.cstars || 0) >= i ? "on" : ""}" data-a="cstar" data-v="${i}" aria-label="${i} stars">${star(true, 32)}</button>`).join("")}</div>
    <textarea class="inp area" data-f="ctext" placeholder="What do you like? What could be better? (optional)" style="min-height:70px">${esc(f.ctext || "")}</textarea>${err1()}<button class="btn" data-a="creview">Send review</button><button class="link" data-a="crlater">Maybe later</button></div></div>`; };
  // scrub bar: drag anywhere on it, with a time tip (pointer events, like the old site)
  const ratioAt = (e, el) => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  document.addEventListener("pointerdown", (e) => { const sc = e.target.closest("[data-scrub]"); if (!sc || !YP.p || !YP.dur) return; e.preventDefault(); sc.setPointerCapture(e.pointerId); YP.scrubbing = true; scrubTo(e, sc); });
  document.addEventListener("pointermove", (e) => { const sc = e.target.closest("[data-scrub]"); if (sc && YP.dur) { const r = ratioAt(e, sc), tip = sc.querySelector(".vtip"); if (tip) { tip.textContent = fmtT(r * YP.dur); tip.style.left = `${r * 100}%`; tip.style.opacity = 1; } if (YP.scrubbing) scrubTo(e, sc); } if (e.target.closest("[data-vp]")) showCtl(); });
  document.addEventListener("pointerup", (e) => { if (!YP.scrubbing) return; YP.scrubbing = false; const sc = document.querySelector("[data-scrub]"); if (sc) { const r = ratioAt(e, sc); try { YP.p.seekTo(r * YP.dur, true); } catch {} YP.last = r * YP.dur; const tip = sc.querySelector(".vtip"); if (tip) tip.style.opacity = 0; } showCtl(); });
  function scrubTo(e, sc) { const r = ratioAt(e, sc), pl = sc.querySelector(".vplayed"); if (pl) pl.style.width = `${r * 100}%`; const tm = document.querySelector(".vtime"); if (tm) tm.textContent = `${fmtT(r * YP.dur)} / ${fmtT(YP.dur)}`; }
  // tap: first tap shows the controls, the next one plays or pauses; double tap = full screen
  let lastTap = 0;
  document.addEventListener("click", (e) => { if (!e.target.closest("[data-vtap]")) return; const now = Date.now(); if (now - lastTap < 300) { A.vfull(); render(); lastTap = 0; return; } lastTap = now; if (YP.hide && YP.playing) { showCtl(); return; } A.vplay(); });
  // keyboard shortcuts while a lesson is open (space/k, j/l, arrows, f, m) — not while typing
  document.addEventListener("keydown", (e) => { if (S.layer !== "lesson" || !YP.p || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const k = e.key;
    if (k === " " || k === "k") { e.preventDefault(); A.vplay(); } else if (k === "j" || k === "ArrowLeft") { e.preventDefault(); A.vback(); } else if (k === "l" || k === "ArrowRight") { e.preventDefault(); A.vfwd(); }
    else if (k === "ArrowUp" || k === "ArrowDown") { e.preventDefault(); try { YP.p.setVolume(Math.max(0, Math.min(100, YP.p.getVolume() + (k === "ArrowUp" ? 5 : -5)))); } catch {} } else if (k === "f") { A.vfull(); render(); } else if (k === "m") { A.vmute(); render(); } else return; showCtl(); });
  document.addEventListener("fullscreenchange", () => { YP.fs = !!document.fullscreenElement; render(); });
  document.addEventListener("webkitfullscreenchange", () => { YP.fs = !!document.webkitFullscreenElement; render(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushWatch(); }); // don't lose the tail of a session
  document.addEventListener("pointerdown", (e) => { if (YP.menu && !e.target.closest(".vmenu") && !e.target.closest("[data-a=vmenu]")) { YP.menu = false; vpState(); } });
  // anti-download: no right-click / long-press menu on the player, no drag
  document.addEventListener("contextmenu", (e) => { if (e.target.closest(".vplayer")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest(".vplayer")) e.preventDefault(); });
  function render() {
    settleAll();
    const app = $("#app"), u = me();
    const keep = [...app.querySelectorAll("#main, .page, .auth, .sheet")].map((el) => [el.className, el.scrollTop]);
    let html;
    if (S.join && (!u || (u.role === "teacher" && (TT(u.tid)?.status === "draft" || S.js === 6)))) html = join() + (S.sheet === "google" ? googleSheet() : "");
    else if (!u) html = auth() + (S.sheet === "google" ? googleSheet() : "");
    else if (u.role === "student" && (!u.profile || S.ob >= ONB_STEPS) && !u.onbSkip && !S.obDone) html = onbView() + popView();
    else {
      if (!S.tab || !TABSETS[u.role].some(([k]) => k === S.tab)) S.tab = HOME[u.role];
      const tabs = TABSETS[u.role], touring = !u.toured, spot = touring ? TOURS[u.role][S.tourI][0] : null;
      const views = { today, schedule, library, progress, me: meS, thome, tclasses, treviews, tearn, tprofile, aover, ateachers, areports, amoney, ateam };
      const layers = { course: coursePage, lesson: lessonPage, cert: certView, wait, room, done, player, tprof, app: appView, tadmin: tadminView, report: reportView, plans: plansView, checkout: checkoutView, teach: teachRoom, set: setView };
      const sheets = { report: reportSheet, newclass: newClassSheet, addteacher: addTeacherSheet, code: codeSheet, reply: replySheet, invite: inviteSheet, bookc: bookSheet, quiz: quizSheet, creview: creviewSheet, chg: chgSheet, subpick: subSheet, vcode: vcodeSheet };
      const bell = u.role === "student" ? creditChip(u) + (S.tab === "today" ? `<button class="ib" data-a="set" data-v="notify" aria-label="Notifications">${ic("bell", 24)}<span class="pip"></span></button>` : "") : `<span class="roletag">${u.role}</span>`;
      html = `<header class="bar"><h1>${TITLES[S.tab]}</h1>${bell}</header><main id="main"><div class="screen">${views[S.tab]()}</div></main>
        <nav class="tabs ${touring ? "touring" : ""}" style="grid-template-columns:repeat(${tabs.length},1fr)">${tabs.map(([k, l, i]) => `<button class="tab ${i ? "" : "center"} ${S.tab === k ? "on" : ""} ${spot === k ? "spot" : ""}" data-a="tab" data-v="${k}"><span class="pi">${i ? ic(i, 24) : octo()}</span><span>${l}</span></button>`).join("")}</nav>
        ${S.layer ? layers[S.layer]() : ""}${S.sheet && sheets[S.sheet] ? sheets[S.sheet]() : ""}${touring && !S.layer ? tour(u) : ""}${popView()}`;
    }
    const ae = document.activeElement, af = ae && ae.dataset && ae.dataset.f, sel = af && ae.selectionStart != null ? [ae.selectionStart, ae.selectionEnd] : null;
    if (html !== lastHtml) { lastHtml = html; const tpl = document.createElement("template"); tpl.innerHTML = html; morphKids(app, tpl.content); }
    if (af) { const el = app.querySelector(`[data-f="${af}"]`); if (el) { el.focus({ preventScroll: true }); if (sel) try { el.setSelectionRange(sel[0], sel[1]); } catch {} } }
    for (const [cls, y] of keep) { const el = [...app.querySelectorAll("#main, .page, .auth, .sheet")].find((e) => e.className === cls); if (el) el.scrollTop = y; }
    if (S.layer === "room" && S.cam && YZLive.S.state !== "on") attachCam();
    YZLive.mount(app);
    playerSync();
  }
  async function attachCam() { const v = document.querySelector("[data-self]"); if (!v) return; try { if (!stream) stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }); v.srcObject = stream; } catch { S.cam = false; toast("Camera not available: allow it in Settings"); render(); } }
  const stopCam = () => { if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; } };
  let wake = null;
  async function keepAwake(on) { try { if (on && "wakeLock" in navigator) wake = await navigator.wakeLock.request("screen"); else if (wake) { await wake.release(); wake = null; } } catch {} }
  setInterval(() => {
    const left = DEMO.at - Date.now();
    document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = mmss(left)));
    const el = document.querySelector("[data-elapsed]"); if (el && S.joinedAt) el.textContent = mmss(Date.now() - S.joinedAt);
    const cue = document.querySelector("[data-cue]"); if (cue) cue.textContent = Math.floor((performance.now() - cueStart) / 4000) % 2 ? "Breathe out" : "Breathe in";
  }, 250);
  let toastT;
  function toast(msg) { let t = document.querySelector(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); } t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 2400); }

  // ===================================================================== input
  document.addEventListener("input", (e) => {
    const k = e.target.dataset && e.target.dataset.f; if (!k) return;
    S.f[k] = e.target.value;
    if (e.target.hasAttribute("data-redraw")) { render(); return; }
    if (k === "bio") { const c = document.querySelector("[data-count-bio]"); if (c) c.textContent = `${e.target.value.length} / 600 · at least 80`; }
  });
  document.addEventListener("submit", (e) => { if (e.target.matches("[data-chatform]")) { e.preventDefault(); A.say(); render(); } });
  document.addEventListener("change", (e) => { if (!e.target.matches("[data-cur]")) return; S.cur = e.target.value; const u = me(); if (u) { u.cur = S.cur; save(); } render(); });
  document.addEventListener("change", async (e) => {
    const k = e.target.dataset && e.target.dataset.file; if (!k) return;
    const files = [...e.target.files]; if (!files.length) return;
    const big = !k.startsWith("video") && files.find((f) => f.size > 10 * 1024 * 1024); if (big) { toast(`${big.name} is over 10 MB`); return; }
    S.err = "";
    if (k === "certs") { S.f.certs = [...(S.f.certs || myT()?.certs || []), ...files.map((f) => { S.blobs[f.name] = URL.createObjectURL(f); return { name: f.name, size: f.size, status: "review" }; })]; }
    if (k === "morecert") { const t = myT(); files.forEach((f) => { S.blobs[f.name] = URL.createObjectURL(f); t.certs.push({ name: f.name, size: f.size, status: "review" }); }); save(); toast("Certificate added. Our team will check it."); }
    if (k === "practical") { const m = myCourse(me(), S.cid), f = files[0]; if (!m || !f) return; if (f.size > 500 * 1048576) { toast("That video is too big. Keep it under 5 minutes."); return; } m.practical = { status: "review", name: f.name, at: Date.now() }; save(); toast("Sent. A teacher will review it, usually within 3 days."); render(); return; }
    if (k === "photo") { S.f.photo = await shrink(files[0]); if (!S.f.photo) toast("That photo could not be read. Try a JPG or PNG."); }
    if (k === "video" || k === "video2") {
      const f = files[0], t = myT(); if (!t) return;
      if (f.size > 300 * 1048576) { toast("That video is over 300 MB. Try a shorter one."); return; }
      const url = URL.createObjectURL(f); const dur = await new Promise((res) => { const v = document.createElement("video"); v.preload = "metadata"; v.onloadedmetadata = () => res(v.duration || 0); v.onerror = () => res(0); v.src = url; });
      if (dur > 185) { URL.revokeObjectURL(url); toast(`That video is ${mmssd(dur)}. Please keep it under 3 minutes.`); return; }
      S.blobs["v:" + t.id] = url; const meta = { name: f.name, size: f.size, dur };
      if (k === "video") S.f.video = meta; else { t.video = meta; save(); toast("Intro video added to your profile"); }
    }
    render();
  });
  const shrink = (file) => new Promise((res) => { const img = new Image(); img.onload = () => { const s = 256, c = document.createElement("canvas"); c.width = c.height = s; const m = Math.min(img.width, img.height); c.getContext("2d").drawImage(img, (img.width - m) / 2, (img.height - m) / 3, m, m, 0, 0, s, s); res(c.toDataURL("image/jpeg", 0.8)); }; img.onerror = () => res(""); img.src = URL.createObjectURL(file); });

  // what a successful payment gives the student (test or real)
  function grant(u, item, cur, method, refNo, test) {
    const w = wallet(u), x = itemOf(item), price = priceIn(x, cur), cr = test ? upgradeCredit(u, x, cur) : { amt: 0, take: [] }, amount = Math.round((price - cr.amt) * 100) / 100, gst = gstOf(amount, cur), fee = feeOf(amount, cur, method);
    cr.take.forEach(([pid, k]) => { const p = w.packs.find((y) => y.id === pid); if (p) p.left -= k; }); // the swapped coins leave the wallet
    const r = { id: "s" + Date.now().toString(36), type: "sale", at: Date.now(), uid: u.id, who: short(u.name), item, cur, price, credit: cr.amt, gst, fee, amount, inr: toInr(amount, cur), ref: refNo, method, test: !!test };
    DB.ledger.push(r); u.cur = cur;
    if (String(item).startsWith("course:")) { const [, cid, tier] = item.split(":"); u.courses = u.courses || {}; const m0 = u.courses[cid]; if (tier === "upgrade" && m0) m0.tier = "full"; else u.courses[cid] = { tier, done: m0 ? m0.done : [], quiz: m0 ? m0.quiz : {}, at: Date.now() }; S.afterPay = { layer: "course", cid }; }
    else if (item === "replay") u.replays = true;
    else if (x.kind === "pack") w.packs.push({ id: "k" + Date.now().toString(36), item, left: x.n, exp: x.days ? Date.now() + x.days * day : 0, per: toInr(price, cur) / x.n, net: netInr(amount, cur) / x.n, at: Date.now() });
    else if (x.kind === "custom") { const cur0 = monthOn(u), from = cur0 ? cur0.to + 60e3 : Date.now(); if (w.month && !cur0) settlePlan(u, w.month); w.month = { id: item, perDay: x.perDay, from, to: classDaysEnd(from, x.D), per: toInr(price, cur) / x.n, net: (cur0 ? cur0.net || 0 : 0) + netInr(amount, cur), n: (cur0 ? cur0.n || 0 : 0) + x.n }; }
    else { const from = Date.now(), cur0 = monthOn(u); if (w.month && !cur0) settlePlan(u, w.month); w.month = { net: (cur0 ? cur0.net || 0 : 0) + netInr(amount, cur), n: (cur0 ? cur0.n || 0 : 0) + x.n, id: item, perDay: x.perDay, from: cur0 ? cur0.from : from, to: (cur0 ? cur0.to : from) + (x.kind === "week" ? 7 : x.kind === "year" ? 365 : 30) * day, per: toInr(price, cur) / x.n }; }
    const pd = S.pending;
    if (pd && (plan(item) || customOf(item))) { const got = takeSession(u, pd.k); if (got) { bookings(u)[pd.k] = { ...got, tid: pd.tid, name: pd.name }; S.pendingDone = pd.name; S.pending = null; } }
    save(); S.receipt = r; S.paying = "ok"; return r;
  }
  // Pop-up cards for moments that need attention (payment failed, booking closed...): centred card, Astha, one clear next step.
  function popup(kind, title, text, more) { S.pop = { kind, title, text, ...(more || {}) }; }
  function popView() {
    const p = S.pop; if (!p) return "";
    const pose = { fail: "oops", warn: "oops", closed: "sleep", ok: "yes", info: "hello" }[p.kind] || "hello";
    return `<div class="popscrim" data-a="popclose"><div class="popcard ${p.kind}" data-stop role="alertdialog" aria-modal="true" aria-label="${esc(p.title)}">${astha(pose, "pop", "width:100px;margin:-48px auto 2px")}
      <b class="pt2">${esc(p.title)}</b><p class="sub">${esc(p.text)}</p>
      ${p.act ? `<button class="btn" data-a="${p.act}" ${p.v ? `data-v="${esc(p.v)}"` : ""}>${esc(p.btn || "OK")}</button><button class="btn ghost sm" data-a="popclose">${esc(p.btn2 || "Close")}</button>` : `<button class="btn" data-a="popclose">${esc(p.btn || "OK")}</button>`}
      ${p.help ? `<a class="link" href="${WA_LINK}" target="_blank" rel="noopener">Need help? WhatsApp us</a>` : ""}</div></div>`;
  }
  // ---------- first-run questions (owner, 2026-12-06: like Duolingo, but few). Each answer changes something real:
  // goals + level -> "For you" courses; days a week + classes a day -> the plan we recommend; class times -> "Your time" in Coming up.
  const GOALS = [["flex", "Flexibility and strength"], ["calm", "Calm and less stress"], ["sleep", "Better sleep"], ["back", "Back and posture"], ["fit", "Fitness and weight"], ["spirit", "Meditation and inner growth"], ["teach", "Become a yoga teacher"]];
  const LEVELS = [["new", "New to yoga", "Never or only a few times"], ["some", "Some practice", "On and off, or a while ago"], ["reg", "Regular", "I practise most weeks"], ["teach", "I teach yoga", "Looking to go deeper"]];
  const DPW = [[2, "1 to 2 days a week", "Gently, around a busy life"], [4, "3 to 4 days a week", "A steady habit"], [6, "5 to 6 days a week", "Every class day"]];
  const GOAL_COURSES = { flex: "hatha30", fit: "hatha30", calm: "meditate", sleep: "breath", back: "anatomy", spirit: "sutras", teach: "ytt200" };
  const forYou = (u) => { const p = u && u.profile; if (!p) return []; const ids = (p.goals || []).map((g) => GOAL_COURSES[g]).filter(Boolean); if (p.level === "teach") ids.push("ytt300"); return [...new Set(ids)]; };
  const ONB_STEPS = 5;
  function onbView() {
    const u = me(), i = S.ob || 0, a = (S.obA = S.obA || { goals: [], slots: [] }), slotsS = [...DB.slots].sort((x, y) => x.h - y.h);
    const opt = (on, act, v, title, sub2) => `<button class="obopt ${on ? "on" : ""}" data-a="${act}" data-v="${v}" aria-pressed="${on}"><span class="grow"><b>${title}</b>${sub2 ? `<span class="sub">${sub2}</span>` : ""}</span><span class="rd">${on ? ic("check", 14, 3) : ""}</span></button>`;
    const steps = [
      ["What brings you to yoga?", "Pick up to 3.", "hello", GOALS.map(([k, l]) => opt(a.goals.includes(k), "obgoal", k, l)).join(""), a.goals.length > 0],
      ["How much yoga have you done?", "So teachers know where you are starting.", "lotus", LEVELS.map(([k, l, d]) => opt(a.level === k, "obset", "level:" + k, l, d)).join(""), !!a.level],
      ["How often would you like to practise?", "You can change this any time.", "calendar", DPW.map(([k, l, d]) => opt(a.dpw === k, "obset", "dpw:" + k, l, d)).join(""), !!a.dpw],
      ["How many classes on a practice day?", "Most people start with one.", "warrior", [[1, "1 class", "About an hour"], [2, "2 classes", "Morning and evening, or two styles"], [3, "3 classes", "Go all in"]].map(([k, l, d]) => opt(a.k === k, "obset", "k:" + k, l, d)).join(""), !!a.k],
      ["Which class times suit you?", `Shown in your time (${esc(myTz())}). Pick any.`, "diya", slotsS.map((x) => opt(a.slots.includes(x.id), "obslot", x.id, `${local(startOf(1, x.h))} · ${esc(x.t)}`, `${istLabel(x.h)} · ${esc(TT(x.tc).name)}`)).join(""), true],
    ];
    if (i >= ONB_STEPS) { // the result: what we recommend and why
      const cur = curOf(), r = recommend(u.profile, cur), x = itemOf(r.id);
      return `<div class="onb"><div class="obtop"><span class="grow"></span></div>${astha("yes", "pop", "width:150px;margin:0 auto")}
        <b class="obq">Your practice is ready</b><p class="sub" style="text-align:center">About <b>${r.M} classes a month</b>, ${u.profile.k} a day on ${u.profile.dpw === 6 ? "every class day" : `${u.profile.dpw === 2 ? "1 to 2" : "3 to 4"} days a week`}.</p>
        <section class="card obrec"><span class="badge hariom">Recommended for you</span><b>${esc(x.name)}</b><span class="obp">${money(priceIn(x, cur), cur)} <span class="sub">${r.times > 1 ? `× ${r.times} · ` : ""}≈ ${money(r.cost / r.M, cur)} a class</span></span><span class="sub">${r.why}</span></section>
        <button class="btn" data-a="obdone" data-v="free">${wallet(u).freeUsed ? "Go to my classes" : "Start with my free class"}</button>
        <button class="btn ghost" data-a="obdone" data-v="plans">See plans, or build my own</button></div>`;
    }
    const [q, hint, pose, body, ok] = steps[i];
    return `<div class="onb"><div class="obtop">${i ? `<button class="ib" data-a="obback" aria-label="Back">${ic("back", 22, 2)}</button>` : "<span></span>"}<div class="obbar"><i style="width:${((i + 1) / ONB_STEPS) * 100}%"></i></div><button class="link" data-a="obskip">Skip</button></div>
      <div class="obhead">${astha(pose, "float", "width:86px;flex:none")}<span class="grow"><b class="obq">${q}</b><span class="sub">${hint}</span></span></div>
      <div class="obopts">${body}</div><button class="btn obnext" data-a="obnext" ${ok ? "" : "disabled"}>${i === ONB_STEPS - 1 ? "See my plan" : "Continue"}</button></div>`;
  }
  // cheapest way to get the classes they said they want, for a month (counts buying a pack more than once)
  function recommend(pf, cur) {
    const K = (pf && pf.k) || 1, dpw = (pf && pf.dpw) || 2, M = Math.max(1, Math.round(dpw * 4.33 * K)), opts = [];
    for (const x of DB.plans.list.filter(shown)) {
      if (x.kind === "pack") { const times = Math.ceil(M / x.n); opts.push({ id: x.id, times, cost: priceIn(x, cur) * times, why: times > 1 ? `Buy it ${times} times a month. Coins suit practice on some days.` : "Coins suit practice on some days, not every day." }); }
      if (x.kind === "month" && x.perDay >= K && dpw >= 4) opts.push({ id: x.id, times: 1, cost: priceIn(x, cur), why: `Up to ${x.perDay} a day, Monday to Saturday, the lowest price per class.` });
    }
    const best = opts.sort((a, b) => a.cost - b.cost)[0];
    return { ...best, M };
  }
  function grantAll(u, items, cur, method, refNo, test) {
    const lines = items.map((it) => grant(u, it, cur, method, refNo, test)), sumOf = (k) => Math.round(lines.reduce((a, y) => a + (y[k] || 0), 0) * 100) / 100;
    S.receipt = { ...lines[0], lines, amount: sumOf("amount"), gst: sumOf("gst"), credit: sumOf("credit") }; S.paying = "ok"; S.extras = []; save();
  }
  const rzpLib = () => window.Razorpay ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "https://checkout.razorpay.com/v1/checkout.js"; sc.onload = res; sc.onerror = () => rej(new Error("lib")); document.head.appendChild(sc); });
  async function razorpay(u, items, cur, method) {
    const item = items.join(",");
    S.paying = "busy"; render();
    const fail = (m) => { S.paying = ""; popup("fail", "Payment didn't go through", m, { btn: "Try again", help: true }); render(); };
    try {
      const o = await (await fetch("/api/pay/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items, cur }) })).json();
      if (!o.orderId) return fail("Could not start the payment. Please try again.");
      await rzpLib();
      const rz = new window.Razorpay({
        key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: "Yogenza", description: items.map((i) => itemOf(i).name).join(" + ").slice(0, 250),
        prefill: { name: u.name, email: u.email }, notes: { app: "yogenza", item }, theme: { color: "#4A6356" },
        method: method === "UPI" ? { upi: true, card: true, netbanking: true, wallet: false } : undefined,
        handler: async (resp) => {
          try {
            const v = await (await fetch("/api/pay/verify", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ orderId: resp.razorpay_order_id, paymentId: resp.razorpay_payment_id, signature: resp.razorpay_signature }) })).json();
            if (!v.ok || v.item !== item) return fail("We could not confirm this payment. If money was taken, message us on WhatsApp with your receipt.");
            grantAll(u, items, cur, method, resp.razorpay_payment_id, v.test); render();
          } catch { fail("We could not confirm this payment. If money was taken, message us on WhatsApp."); }
        },
        modal: { ondismiss: () => { if (S.paying === "busy") { S.paying = ""; render(); } } },
      });
      rz.on("payment.failed", (e) => fail("Payment failed: " + ((e && e.error && e.error.description) || "please try again") + ". No money was taken."));
      rz.open();
    } catch { fail("Could not open the payment window. Check your internet and try again."); }
  }

  const icsFor = (title, start, mins) => {
    const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Yogenza//Live class//EN", "BEGIN:VEVENT", `UID:${start.getTime()}-${Math.random().toString(36).slice(2, 8)}@yogenza.com`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(new Date(start.getTime() + mins * 60000))}`,
      `SUMMARY:${title} · Yogenza live class`, "DESCRIPTION:Join from the Yogenza app: https://yogenza.com/app/", "URL:https://yogenza.com/app/", "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", "DESCRIPTION:Your class starts in 15 minutes", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  };
  function bookSheet() {
    const b = S.bk, u = me(), t = TT(b.t), at = new Date(Number(b.at)), w = wallet(u), c = credits(u);
    const when = (d) => { try { return d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "short", timeZone: myTz() }); } catch { return d.toDateString(); } };
    if (S.bkDone) return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop style="text-align:center"><div class="grab"></div>${astha("yes", "pop", "width:130px;margin:0 auto")}<b style="font-size:21px">You're booked</b>
      <p class="sub">${esc(b.n)} · ${when(at)}, ${local(at)}</p>
      <a class="btn sage" href="${S.bkIcs}" download="yogenza-class.ics">${ic("cal", 20)}Add to calendar</a><button class="btn ghost" data-a="closesheet">Done</button><p class="hint">Your calendar reminds you 15 minutes before.</p></div></div>`;
    const mm = monthOn(u), capped = mm && !monthCovers(u, b.k);
    const uses = !w.freeUsed ? ["Your first class is free", "No coin used"] : monthCovers(u, b.k) ? [`Included in your ${memWord(mm)}`, `${monthUsed(u, keyDate(b.k)) + 1} of ${mm.perDay} today`] : c ? ["Uses 1 coin", capped ? `Your ${memWord(mm)} covers ${dowOf(keyDate(b.k)) === 0 ? "Monday to Saturday" : `${mm.perDay} a day`} · ${c - 1} coin${c - 1 === 1 ? "" : "s"} left after this` : `${c - 1} coin${c - 1 === 1 ? "" : "s"} left after this`] : ["You need a coin", capped ? `Your ${memWord(mm)} classes for that day are used` : "Choose coins or a membership next"];
    const ok = !w.freeUsed || monthCovers(u, b.k) || c > 0;
    return `<div class="scrim" data-a="closesheet"><div class="sheet" data-stop><div class="grab"></div><span class="roletag">Confirm booking</span><b style="font-size:21px">${esc(b.n)}</b>
      <div class="bkrows"><div>${ic("clock", 20)}<span><b>${when(at)}, ${local(at)}</b><small>${Number(b.len || 60)} min · ${istLabel(((at.getTime() + IST) % day) / 3600e3)}</small></span></div>
        <div>${t ? av(t, "", "width:22px;height:22px") : ""}<span><b>${t ? esc(t.name) : ""}</b><small>Live on Yogenza</small></span></div>
        <div><img class="coinic" src="img/coin-s.webp" alt=""><span><b>${uses[0]}</b><small>${uses[1]}</small></span></div></div>
      <p class="hint">Free cancellation until ${local(new Date(at.getTime() - 4 * 3600e3))} ${when(new Date(at.getTime() - 4 * 3600e3)).split(",")[0]} (4 hours before). After that the class counts as used.</p>
      ${ok ? `<button class="btn" data-a="confirmbook">Confirm booking</button>` : `<button class="btn" data-a="confirmbook">Choose a plan</button>`}</div></div>`;
  }

  const A = {
    auth: (d) => { S.auth = d.to; S.err = ""; },
    showpw: () => { S.showPw = !S.showPw; },
    tick: (d) => { S.f[d.k] = !S.f[d.k]; },
    google: () => { S.sheet = "google"; },
    closesheet: () => { S.sheet = null; S.err = ""; S.ctid = null; },
    gpick: (d) => { const u = DB.users.find((x) => x.id === d.u); u.provider = "google"; signIn(u); },
    gother: () => { S.sheet = null; S.err = ""; if (S.join) toast("Prototype: type your name and email below, as Google would fill them"); else { S.auth = "gnew"; S.f = { name: "", email: "" }; } },
    gnew: () => { const { name = "", email = "" } = S.f; if (!name.trim()) return (S.err = "Please enter your name."); if (!validEmail(email)) return (S.err = "Please enter a valid email."); const ex = DB.users.find((x) => x.email === email.toLowerCase()); if (ex) return signIn(ex); const ae = ageErr(S.f); if (ae) return (S.err = ae); const nu = newUser("student", name.trim(), email, null, "google"); nu.age = ageOf(S.f.dob); if (nu.age < 18) nu.parent = { name: S.f.pname.trim(), email: S.f.pemail.trim() }; save(); signIn(nu); },
    login: () => { const { email = "", pass = "" } = S.f; const u = DB.users.find((x) => x.email === email.trim().toLowerCase()); if (!u || u.pass !== pass) return (S.err = "That email and password don't match. Try again or reset your password."); if (u.closed) return (S.err = "This account is closed. Message us on WhatsApp if that's a mistake."); signIn(u); },
    signup: () => { const { name = "", email = "", pass = "", agree } = S.f; if (!name.trim()) return (S.err = "Please enter your name."); if (!validEmail(email)) return (S.err = "Please enter a valid email."); if (DB.users.some((x) => x.email === email.toLowerCase())) return (S.err = "There is already an account with this email. Sign in instead."); if (!validPw(pass)) return (S.err = "Password: at least 8 characters, with a letter and a number."); const ae = ageErr(S.f); if (ae) return (S.err = ae); if (!agree) return (S.err = "Please accept the Terms and Privacy Policy."); S.auth = "verify"; S.err = ""; },
    verify: () => { if (!/^\d{6}$/.test(S.f.code || "")) return (S.err = "Enter the 6-digit code from the email."); const nu = newUser("student", S.f.name.trim(), S.f.email, S.f.pass, "email"); nu.age = ageOf(S.f.dob); if (nu.age < 18) nu.parent = { name: S.f.pname.trim(), email: S.f.pemail.trim() }; save(); signIn(nu); },
    forgot: () => { if (!validEmail(S.f.email)) return (S.err = "Please enter a valid email."); toast("If that email has an account, a reset link is on its way"); S.auth = "login"; S.err = ""; },
    demo: (d) => signIn(DB.users.find((x) => x.id === d.u)),
    reset: () => { if (!confirm("Reset all demo data on this phone?")) return; DB = seed(); save(); setSession(null); S.f = {}; S.layer = null; S.sheet = null; S.auth = "start"; toast("Demo data reset"); },
    signout: () => { stopCam(); YZLive.leave(); setSession(null); S.auth = "start"; S.f = {}; S.layer = null; S.sheet = null; S.join = false; history.replaceState(null, "", location.pathname); },
    // teacher application
    jcreate: () => { const { name = "", email = "", pass = "" } = S.f; if (!name.trim()) return (S.err = "Please enter your full name."); if (!validEmail(email)) return (S.err = "Please enter a valid email."); if (DB.users.some((x) => x.email === email.toLowerCase())) return (S.err = "This email already has an account. Sign in instead."); if (!validPw(pass)) return (S.err = "Password: at least 8 characters, with a letter and a number."); const u = newUser("teacher", name.trim(), email, pass, "email"); setSession(u.id); S.js = 1; S.f = {}; S.err = ""; },
    jlogin: () => { S.join = false; S.auth = "login"; history.replaceState(null, "", location.pathname); },
    jnext: () => { const e = jcommit(); if (e) return (S.err = e); S.err = ""; S.f = { ag: S.f.ag }; S.js += 1; const p = document.querySelector(".auth"); if (p) p.scrollTop = 0; },
    jback: () => { S.err = ""; S.js = Math.max(1, S.js - 1); },
    jdone: () => { S.join = false; S.js = 0; S.f = {}; S.tab = "thome"; history.replaceState(null, "", location.pathname); },
    subj: (d) => { const cur = S.f.subjects || myT().subjects || []; S.f.subjects = cur.includes(d.s) ? cur.filter((x) => x !== d.s) : [...cur, d.s]; },
    rmcert: (d) => { const c = [...(S.f.certs || myT().certs)]; c.splice(Number(d.k), 1); S.f.certs = c; },
    agree: (d) => { S.f.ag = { ...(S.f.ag || {}), [d.k]: !(S.f.ag || {})[d.k] }; },
    // shell
    tab: (d) => { S.tab = d.v; S.layer = null; S.sheet = null; S.err = ""; const m = $("#main"); if (m) m.scrollTop = 0; },
    tournext: () => { const u = me(); if (S.tourI >= TOURS[u.role].length - 1) { u.toured = true; save(); S.tab = HOME[u.role]; S.tourI = 0; } else { S.tourI += 1; const t = TOURS[u.role][S.tourI][0]; if (t) S.tab = t; } },
    tourskip: () => { const u = me(); u.toured = true; save(); S.tab = HOME[u.role]; S.tourI = 0; },
    retour: () => { const u = me(); u.toured = false; S.tourI = 0; save(); },
    toast: (d) => { toast(d.m); return "noredraw"; },
    // student
    seg: (d) => { S.seg = d.v; }, day: (d) => { S.day = Number(d.v); }, style: (d) => { S.style = d.v; }, rsubj: (d) => { S.rsubj = d.v; },
    book: (d) => {
      if (!bookings(me())[d.k] && !d.go) { S.bk = { ...d }; S.bkDone = false; S.sheet = "bookc"; return; }
      const u = me(), w = wallet(u), b = bookings(u), at = Number(d.at || 0);
      if (b[d.k]) {
        const late = at && at - Date.now() < 4 * 3600e3 && b[d.k].kind !== "month";
        if (late && !confirm("Less than 4 hours before class: the coin will not come back. Cancel anyway?")) return "noredraw";
        if (!late) giveBack(u, b[d.k]);
        const kind = b[d.k].kind; delete b[d.k]; save(); toast(late || kind === "month" ? "Booking cancelled" : "Cancelled. Your coin is back."); return;
      }
      if (at && Date.now() > at + 5 * 60e3) { popup("closed", "Booking has closed", "This class started more than 5 minutes ago. Pick another class from the schedule.", { btn: "See the schedule", act: "tab", v: "schedule", btn2: "OK" }); return; }
      if (!w.freeUsed) { b[d.k] = { kind: "free", tid: d.t, name: d.n }; w.freeUsed = true; save(); toast("Booked: your first class is free"); return; }
      const got = takeSession(u, d.k);
      if (got) { b[d.k] = { ...got, tid: d.t, name: d.n }; save(); toast(got.kind === "month" ? `Booked with your ${memWord(monthOn(u))}` : `Booked with 1 coin. ${credits(u)} left`); return; }
      const m = monthOn(u), sunday = dowOf(keyDate(d.k)) === 0;
      S.pending = { k: d.k, tid: d.t, name: d.n }; S.layer = "plans"; S.buy = "single";
      toast(m && sunday ? `Sunday classes use a coin: add one to book` : m ? `Your ${m.perDay} membership class${m.perDay > 1 ? "es" : ""} for that day are booked. Add a coin for more.` : "Choose coins or a membership to book");
    },
    plans: () => { S.pending = null; S.layer = "plans"; S.err = ""; S.sheet = null; },
    confirmbook: () => { const d = { ...S.bk, go: 1 }; A.book(d); if (bookings(me())[d.k]) { S.bkDone = true; const tt = document.querySelector(".toast"); if (tt) tt.hidden = true; if (S.bkIcs) URL.revokeObjectURL(S.bkIcs); S.bkIcs = URL.createObjectURL(new Blob([icsFor(d.n, new Date(Number(d.at)), Number(d.len || 60))], { type: "text/calendar" })); } else S.sheet = null; },
    ptab: (d) => { if (d.v === "custom") S.ptabPrev = S.ptab && S.ptab !== "custom" ? S.ptab : "pack"; S.ptab = d.v; },
    cday: (d) => { S.cD = Math.min(CUSTOM.maxD, Math.max(CUSTOM.minD, (S.cD || 3) + Number(d.v))); },
    cdayset: (d) => { S.cD = Number(d.v); },
    cclass: (d) => { S.cK = Number(d.v); },
    cclassby: (d) => { S.cK = Math.min(maxPerDay(), Math.max(1, (S.cK || 1) + Number(d.v))); },
    pickfixed: (d) => { const x = plan(d.v); S.ptab = x.kind; S.buy = x.id; },
    obgoal: (d) => { const g = S.obA.goals, i = g.indexOf(d.v); if (i >= 0) g.splice(i, 1); else if (g.length < 3) g.push(d.v); else toast("Up to 3: take one off first"); },
    obset: (d) => { const [k, v] = d.v.split(":"); S.obA[k] = k === "level" ? v : Number(v); },
    obslot: (d) => { const g = S.obA.slots, i = g.indexOf(d.v); if (i >= 0) g.splice(i, 1); else g.push(d.v); },
    obnext: () => { S.ob = (S.ob || 0) + 1; if (S.ob >= ONB_STEPS) { const u = me(); u.profile = { ...S.obA, at: Date.now() }; save(); } },
    obback: () => { S.ob = Math.max(0, (S.ob || 0) - 1); },
    obskip: () => { const u = me(); u.onbSkip = true; save(); S.ob = 0; },
    obdone: (d) => { S.obDone = true; S.ob = 0; if (d.v === "plans") { S.layer = "plans"; S.ptab = (itemOf(recommend(me().profile, curOf()).id).kind) || "pack"; } },
    onbredo: () => { const u = me(); S.obA = { goals: [], slots: [], ...(u.profile || {}) }; S.obA.goals = [...(S.obA.goals || [])]; S.obA.slots = [...(S.obA.slots || [])]; S.ob = 0; S.obDone = false; u.onbSkip = false; delete u.profile; S.layer = null; S.set = null; },
    lseg: (d) => { S.lseg = d.v; }, lfil: (d) => { S.lfil = d.v; },
    course: (d) => { S.cid = d.v; S.layer = "course"; S.ctier = null; S.sheet = null; const pg = document.querySelector(".page"); if (pg) pg.scrollTop = 0; },
    ctier: (d) => { S.ctier = d.v; },
    lesson: (d) => { S.lid = d.v; S.layer = "lesson"; S.sheet = null; S.f.note = undefined; const pg = document.querySelector(".page"); if (pg) pg.scrollTop = 0; },
    vplay: () => { if (!YP.p) return "noredraw"; try { YP.p.getPlayerState() === 1 ? YP.p.pauseVideo() : YP.p.playVideo(); } catch {} showCtl(); return "noredraw"; },
    vback: () => { try { const t = Math.max(0, YP.p.getCurrentTime() - 10); YP.p.seekTo(t, true); YP.last = t; } catch {} return "noredraw"; },
    vfwd: () => { try { const t = Math.min(YP.dur || 1e9, YP.p.getCurrentTime() + 10); YP.p.seekTo(t, true); YP.last = t; } catch {} return "noredraw"; },
    vmute: () => { YP.muted = !YP.muted; try { YP.muted ? YP.p.mute() : YP.p.unMute(); } catch {} },
    vmenu: () => { YP.menu = !YP.menu; vpState(); return "noredraw"; },
    vrate: (d) => { YP.speed = Number(d.v); YP.menu = false; try { YP.p.setPlaybackRate(YP.speed); } catch {} },
    vretry: () => { YP.lid = null; YP.err = false; YP.errMsg = ""; const b = document.querySelector(".ytbox"); if (b) b.innerHTML = ""; },
    vfull: () => { const el = vp(); if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return "noredraw"; }
      if (el && (el.requestFullscreen || el.webkitRequestFullscreen)) { try { (el.requestFullscreen || el.webkitRequestFullscreen).call(el); return "noredraw"; } catch {} } S.vfull = !S.vfull; },
    cstar: (d) => { S.f.cstars = Number(d.v); },
    creview: () => { if (!S.f.cstars) return (S.err = "Tap the stars to rate the course."); const u = me(), m = myCourse(u, S.rcid); DB.creviews = DB.creviews || []; DB.creviews.push({ cid: S.rcid, uid: u.id, by: short(u.name), stars: S.f.cstars, text: (S.f.ctext || "").trim(), at: Date.now() }); m.reviewed = true; save(); S.sheet = null; S.err = ""; toast("Thank you for your review"); },
    crlater: () => { const m = myCourse(me(), S.rcid); if (m) m.revDismissed = true; save(); S.sheet = null; },
    savenote: (d) => { const [cid] = d.v.split("-"), m = myCourse(me(), cid); if (!m) return; m.notes = m.notes || {}; m.notes[d.v] = String(S.f.note ?? m.notes[d.v] ?? "").slice(0, 2000); S.f.note = undefined; save(); toast("Note saved"); },
    lgoal: () => { const u = me(), L = (u.learn = u.learn || { days: {}, goal: 120 }), g = [60, 90, 120, 180, 300], i = (g.indexOf(L.goal) + 1) % g.length; L.goal = g[i]; save(); toast(`Weekly goal: ${L.goal} minutes`); },
    ldone: (d) => { const [cid] = d.v.split("-"), m = myCourse(me(), cid); if (!m) return; if (m.done.includes(d.v)) m.done = m.done.filter((x) => x !== d.v); else { m.done.push(d.v); const c = course(cid), ls = lessonsOf(c), k = ls.findIndex((l) => l.id === d.v), nx = ls[k + 1]; save(); if (m.tier === "full" && (!nx || nx.mi !== ls[k].mi) && !m.quiz[ls[k].mi]) { toast("Module done. Time for the quiz."); return; } if (nx) { S.lid = nx.id; toast("Saved. Next lesson."); return; } toast("Course complete!"); } save(); },
    quiz: (d) => { S.qmod = d.v; S.qans = null; S.err = ""; S.sheet = "quiz"; },
    qans: (d) => { S.qans = Number(d.v); },
    qsend: () => { if (S.qans == null) return (S.err = "Choose an answer."); const mi = Number(S.qmod); if (S.qans !== QUIZ[mi % QUIZ.length][2]) return (S.err = "Not quite. Think again and try once more."); const cid = (S.layer === "lesson" ? S.lid.split("-")[0] : S.cid), m = myCourse(me(), cid); m.quiz[mi] = Date.now(); save(); S.sheet = null; S.err = ""; toast("Quiz passed"); },
    showcert: (d) => { S.cid = d.v; S.layer = "cert"; },
    certok: (d) => { const x = DB.users.find((y) => y.id === d.u), m = x.courses[d.c]; DB.certSeq = (DB.certSeq || 0) + 1; m.practical.status = "ok"; m.cert = { no: `YZ-${new Date().getFullYear()}-${String(DB.certSeq).padStart(4, "0")}`, at: Date.now() }; save(); toast(`Certificate ${m.cert.no} issued to ${x.name}`); },
    certredo: (d) => { const x = DB.users.find((y) => y.id === d.u); x.courses[d.c].practical.status = "redo"; save(); toast("Asked to record the practical again"); },
    notifyme: (d) => { const u = me(); u.waitlist = { ...(u.waitlist || {}), [d.v]: Date.now() }; save(); toast("You're on the list. We'll tell you when it's ready."); },
    pick: (d) => { S.buy = d.v; },
    cur: (d) => { S.cur = d.v; const u = me(); if (u) { u.cur = d.v; save(); } },
    upsize: (d) => { S.item = d.v; S.extras = (S.extras || []).filter((e) => e !== d.v); S.buy = d.v; toast("Upgraded"); },
    extra: (d) => { const ex = (S.extras = S.extras || []); const i = ex.indexOf(d.v); if (i >= 0) ex.splice(i, 1); else ex.push(d.v); },
    checkout: (d) => { S.item = d.v; S.extras = []; S.paying = ""; S.err = ""; S.pendingDone = ""; S.layer = "checkout"; fetch("/api/status", { cache: "no-store" }).then((r) => r.json()).then((st) => { S.payLive = !!st.pay; S.payTest = !!st.payTest; if (S.layer === "checkout") render(); }).catch(() => {}); },
    method: (d) => { S.method = d.v; },
    saveprices: () => {
      const P = DB.plans, f = S.f, num = (k, cur) => (f[k] === undefined ? cur : Number(String(f[k]).replace(/[^0-9.]/g, "")));
      const next = P.list.map((x) => (x.retired ? x : { ...x, INR: num("pi-" + x.id, x.INR), USD: num("pu-" + x.id, x.USD) })), rI = num("pi-replay", P.replay.INR), rU = num("pu-replay", P.replay.USD), fI = num("fi", P.fee.INR), fU = num("fu", P.fee.USD), fP = num("fp", P.fee.PP), fX = num("fx", P.fee.PPFIX);
      if (next.some((x) => !(x.INR > 0) || !(x.USD > 0)) || !(rI > 0) || !(rU > 0)) return (S.err = "Every price must be a number above zero.");
      if (![fI, fU, fP].every((v) => v >= 0 && v <= 10) || !(fX >= 0 && fX <= 2)) return (S.err = "Fees: between 0 and 10%, PayPal fixed fee up to $2.");
      const was = { list: P.list, fee: P.fee }; P.list = next; P.fee = { INR: fI, USD: fU, PP: fP, PPFIX: fX };
      const bad = next.filter((x) => !x.retired && planWorst(x) <= 0); // profit in every case (owner, 2026-12-06)
      if (bad.length) { P.list = was.list; P.fee = was.fee; return (S.err = `Below cost in the worst case (one student alone in every class): ${bad.map((x) => x.name).join(", ")}. Raise the price or change teacher pay.`); }
      P.replay = { INR: rI, USD: rU }; save(); S.f = {}; S.err = ""; toast("Prices saved");
    },
    payfail: () => { popup("fail", "Payment failed", "No money was taken. Check your card or UPI details, or try another way to pay.", { btn: "Try again", act: "popclose", btn2: "Change payment method", help: true }); },
    popclose: (d, e) => { S.pop = null; },
    pay: () => {
      const u = me(), items = plan(S.item) || customOf(S.item) ? cartOf() : [S.item], cur = curOf();
      const methods = cur === "INR" ? ["UPI", "Card", "Net banking"] : ["Card", "PayPal"], method = methods.includes(S.method) ? S.method : methods[0];
      S.err = "";
      if (S.payLive && method !== "PayPal") { razorpay(u, items, cur, method); return; }
      S.paying = "busy";
      setTimeout(() => { if (S.paying === "busy" && me() === u) { grantAll(u, items, cur, method, ref(), true); render(); } }, 1600);
    },
    payout: (d) => { DB.ledger.filter((x) => (x.type === "class" || x.type === "topup") && x.tid === d.t && !x.paid).forEach((x) => { x.pay = classPay(x); x.paid = true; x.paidAt = Date.now(); }); save(); toast("Marked as paid (test)"); },
    savetiers: () => {
      const f = S.f, P = DB.plans, n = (k, cur) => (f[k] === undefined ? cur : Number(String(f[k]).replace(/[^0-9]/g, "")));
      const st = P.pay.steps.map(([m, v], i) => [i === 0 ? 1 : n("st-" + i, m), n("sp-" + i, v)]), pay = { steps: st }, fixed = n("py-fixed", P.fixed);
      if (st.some(([m, v]) => !(m >= 1) || !(v > 0)) || !(fixed >= 0)) return (S.err = "Teacher pay: whole numbers only.");
      if (st.some(([m, v], i) => i && (m <= st[i - 1][0] || v < st[i - 1][1]))) return (S.err = "Each step needs more students than the one before, and pay that doesn't go down.");
      const was = P.pay; P.pay = pay; P.fixed = fixed; const bad = P.list.filter((x) => !x.retired && planWorst(x) <= 0);
      if (bad.length) { P.pay = was; return (S.err = `With this pay these plans would lose money in the worst case: ${bad.map((x) => x.name).join(", ")}. Raise their prices first.`); }
      save(); S.f = {}; S.err = ""; toast("Teacher pay saved");
    },
    planhide: (d) => { const x = plan(d.v); if (x) { x.hidden = !x.hidden; save(); toast(x.hidden ? `${x.name} hidden from students` : `${x.name} shown to students`); } },
    tprof: (d) => { S.tid = d.t; S.layer = "tprof"; },
    replay: (d) => { S.replay = Number(d.v); S.layer = "player"; },
    layer: (d) => { S.layer = d.l; if (d.l === "wait") cueStart = performance.now(); if (d.l === "room") { S.joinedAt = Date.now(); S.hand = false; S.panel = ""; keepAwake(true); enterLive("student"); } },
    teach: () => { S.layer = "teach"; S.joinedAt = Date.now(); S.panel = ""; keepAwake(true); enterLive("teacher"); },
    savevcode: () => { const c = (S.f.vcode || lsGet("yz-videocode") || "").trim(); if (!c) return (S.err = "Enter the code."); lsSet("yz-videocode", c); S.sheet = null; S.err = ""; S.f.vcode = undefined; A.vretry(); },
    clearvcode: () => { try { localStorage.removeItem("yz-videocode"); } catch {} S.sheet = null; S.f.vcode = undefined; A.vretry(); },
    savecode: () => { const c = (S.f.code2 || "").trim(); if (!c) return (S.err = "Enter the code."); try { localStorage.setItem("yz-testcode", c); } catch {} S.sheet = null; S.err = ""; connectLive(S.codeFor || "student"); },
    skipcode: () => { S.sheet = null; S.err = ""; },
    endteach: () => { if (YZLive.S.state === "on" && !confirm("End the class for everyone?")) return "noredraw"; YZLive.leave(); keepAwake(false); S.layer = null; S.sheet = null; S.panel = ""; },
    tmic: () => { YZLive.mic(!YZLive.S.micOn); return "noredraw"; },
    smic: () => { YZLive.mic(!YZLive.S.micOn); return "noredraw"; },
    hear: () => { YZLive.startAudio(); return "noredraw"; },
    board: () => { YZLive.board.open(!YZLive.S.boardOpen); return "noredraw"; },
    screen: () => { YZLive.screen(!YZLive.S.screenOn); return "noredraw"; },
    pen: (d) => { YZLive.board.setTool({ color: d.v, eraser: false }); },
    penw: (d) => { YZLive.board.setTool({ width: Number(d.v), eraser: false }); },
    eraser: () => { YZLive.board.setTool({ eraser: true }); },
    undo: () => { YZLive.board.undo(); return "noredraw"; },
    clearb: () => { if (confirm("Clear the whiteboard for everyone?")) YZLive.board.clear(); return "noredraw"; },
    panel: (d) => { S.panel = S.panel === d.v ? "" : d.v; YZLive.openChat(S.panel === "chat"); },
    mod: (d) => { if (d.m === "remove" && !confirm(`Remove ${d.n || "this student"} from the class?`)) return "noredraw"; YZLive.moderate(d.m, d.i, d.s).then((ok) => toast(ok ? ({ speak: "They can speak now", unspeak: "Muted", camoff: "Their camera is off", remove: "Removed from the class", muteall: "All students muted" })[d.m] : "That did not work. Try again.")); return "noredraw"; },
    tcam: () => { YZLive.camera(!YZLive.S.camOn); return "noredraw"; },
    say: () => { const m = (S.f.chatmsg || "").trim(); if (!m) return "noredraw"; S.f.chatmsg = ""; if (YZLive.S.state === "on") YZLive.chat(m); else toast("Chat works once live video is on"); },
    close: () => { if (S.afterPay && S.layer === "checkout") { const a = S.afterPay; S.afterPay = null; S.paying = ""; S.layer = a.layer; S.cid = a.cid; return; } S.layer = null; S.err = ""; S.f = {}; S.reviewed = false; S.paying = ""; S.pending = null; },
    leave: () => {
      stopCam(); YZLive.leave(); S.cam = false; keepAwake(false); S.layer = "done"; S.streak = 15; S.f = {}; S.err = ""; S.reviewed = false; S.sheet = null;
      const u = me(), b = bookings(u).demo;
      if (b) { const d0 = new Date().toDateString(); let c = DB.ledger.find((x) => x.type === "class" && x.tid === DEMO.tc && x.cls === DEMO.t && !x.paid && new Date(x.at).toDateString() === d0); if (!c) DB.ledger.push((c = { id: "c" + Date.now().toString(36), type: "class", at: Date.now(), tid: DEMO.tc, cls: DEMO.t, students: 0, val: 0, paid: false, pay: 0 }));
        const bk = bookings(u).demo, v = attendVal(u, bk); c.students += 1; c.val = (c.val || 0) + v; (u.attend = u.attend || []).push({ cid: c.id, val: v, mid: bk.kind === "month" ? wallet(u).month.from : null, at: Date.now() }); delete bookings(u).demo; save(); }
    },
    cam: () => { S.cam = !S.cam; if (!S.cam) stopCam(); if (YZLive.S.state === "on") YZLive.camera(S.cam); },
    hand: () => { S.hand = !S.hand; YZLive.hand(S.hand); if (S.hand) toast("Your teacher can see your raised hand"); },
    chat: () => { S.panel = S.panel === "chat" ? "" : "chat"; YZLive.openChat(S.panel === "chat"); },
    sheet: (d) => { S.sheet = d.v; S.err = ""; },
    rtype: (d) => { S.f.rtype = d.v; },
    sendreport: () => { if (!S.f.rtype) return (S.err = "Choose what went wrong."); const u = me(); DB.complaints.push({ id: "c" + Date.now().toString(36), tid: DEMO.tc, type: S.f.rtype, note: (S.f.rnote || "").trim(), at: Date.now(), status: "open", cls: DEMO.t, by: short(u.name), uid: u.id }); save(); S.sheet = null; S.err = ""; S.f.rtype = null; S.f.rnote = ""; toast("Report sent. Our team will look at it today."); },
    stars: (d) => { S.f.stars = Number(d.v); },
    rtag: (d) => { const t = S.f.tags || []; S.f.tags = t.includes(d.v) ? t.filter((x) => x !== d.v) : [...t, d.v]; },
    sendreview: () => { if (!S.f.stars) return (S.err = "Tap the stars to rate the class."); const u = me(), t = TT(DEMO.tc); DB.reviews.push({ tid: t.id, subj: DEMO.subj, stars: S.f.stars, text: (S.f.rtext || "").trim(), tags: S.f.tags || [], by: short(u.name), at: Date.now(), uid: u.id }); const [n, a] = t.stats[DEMO.subj] || [0, 0]; t.stats[DEMO.subj] = [n + 1, (a * n + S.f.stars) / (n + 1)]; save(); S.reviewed = true; S.err = ""; },
    // teacher dashboard
    savebio: () => { const t = myT(), b = (S.f.bio ?? t.bio).trim(); if (b.length < 80) { toast(`Bio needs at least 80 characters (now ${b.length})`); return "noredraw"; } t.bio = b; save(); toast("Bio saved"); },
    resubmit: () => { const t = myT(); t.status = "pending"; t.applied = Date.now(); save(); toast("Sent for review again"); },
    cday: (d) => { const v = Number(d.v), c = S.f.days || []; S.f.days = c.includes(v) ? c.filter((x) => x !== v) : [...c, v]; },
    addclass: () => { const t = classTarget(), f = S.f; if (!(f.ctitle || "").trim()) return (S.err = "Give the class a name."); if (!(f.days || []).length) return (S.err = "Pick at least one day."); DB.slots.push({ id: "s" + Date.now().toString(36), created: Date.now(), h: Number(f.ch || 5), t: f.ctitle.trim(), subj: f.csubj || t.subjects[0], len: Number(f.clen || 60), lvl: "All levels", tc: t.id, days: f.days.sort(), cap: 30 }); save(); S.sheet = null; S.f = {}; S.ctid = null; toast("Published. Students can book it now."); },
    classfor: (d) => { S.ctid = d.t; S.f = {}; S.err = ""; S.sheet = "newclass"; },
    asubj: (d) => { const c = S.f.subjects || []; S.f.subjects = c.includes(d.s) ? c.filter((x) => x !== d.s) : [...c, d.s]; },
    thariomtick: () => { S.f.thariom = S.f.thariom === false; },
    addteacher: () => { const f = S.f; if (!(f.tname || "").trim()) return (S.err = "Enter the teacher's name."); if (!validEmail(f.temail)) return (S.err = "Enter a valid email."); if (DB.users.some((x) => x.email === f.temail.toLowerCase())) return (S.err = "That email already has an account."); if (!(f.subjects || []).length) return (S.err = "Pick at least one subject."); const u = newUser("teacher", f.tname.trim(), f.temail, PW, "email"); const t = TT(u.tid); Object.assign(t, { status: "approved", hariom: f.thariom !== false, subjects: f.subjects, stats: Object.fromEntries(f.subjects.map((s) => [s, [0, 0]])), city: "Rishikesh, India", langs: "English, Hindi", bio: "Profile coming soon.", applied: Date.now(), addedBy: me().id }); save(); S.sheet = null; S.f = {}; toast(`${t.name} added. Login sent by email (prototype password ${PW}).`); },
    rmvideo: (d) => { const t = myT(); if (d.k === "video") S.f.video = null; else { t.video = null; save(); } delete S.blobs["v:" + t.id]; },
    demoreplays: () => { me().replays = true; save(); toast("Replays add-on turned on"); },
    // settings
    set: (d) => { S.set = d.v; S.layer = "set"; S.f = {}; S.err = ""; },
    setappear: (d) => { lsSet("yz-appearance", d.v); applyLook(); },
    clearskin: () => { lsSet("yz-skin", null); applyLook(); toast("Back to the standard look"); },
    pref: (d) => { const p = prefs(me()); p[d.k] = !p[d.k]; save(); },
    settz: (d) => { prefs(me()).tz = d.v; save(); toast(d.v ? `Times now in ${d.v}` : "Times follow this phone again"); },
    dsubj: (d) => { const cur = S.f.subjects || myT().subjects; S.f.subjects = cur.includes(d.s) ? cur.filter((x) => x !== d.s) : [...cur, d.s]; },
    savedetails: () => {
      const t = myT(), u = me(), f = S.f, g = (k, cur) => String(f[k] ?? cur ?? "").trim();
      const name = g("dname", t.name), city = g("dcity", t.city), phone = g("dphone", t.phone), langs = g("dlangs", t.langs), sel = f.subjects || t.subjects;
      const miss = [[name, "your name"], [city, "city and country"], [phone, "WhatsApp number"], [langs, "languages"]].filter(([v]) => !v).map(([, l]) => l);
      if (miss.length) return (S.err = `Please add ${miss.join(", ")}.`);
      if (!sel.length) return (S.err = "Keep at least one subject.");
      Object.assign(t, { name, city, phone, langs, years: f.dyears ?? t.years, subjects: sel, stats: Object.fromEntries(sel.map((x) => [x, t.stats[x] || [0, 0]])) });
      if (f.photo) t.photo = f.photo;
      u.name = name; save(); S.layer = null; S.f = {}; S.err = ""; toast("Details saved");
    },
    saveprofile: () => { const u = me(), f = S.f, name = String(f.dname ?? u.name).trim(); if (!name) return (S.err = "Please enter your name."); if (u.parent) { const pn = String(f.dpname ?? u.parent.name).trim(), pe = String(f.dpemail ?? u.parent.email).trim(); if (!pn) return (S.err = "Please enter the parent's name."); if (!validEmail(pe)) return (S.err = "Please enter the parent's email."); u.parent = { name: pn, email: pe }; } u.name = name; save(); S.layer = null; S.f = {}; S.err = ""; toast("Saved"); },
    saveemail: () => { const u = me(), e = String(S.f.nemail || "").trim().toLowerCase(); if (!validEmail(e)) return (S.err = "Enter a valid new email."); if (DB.users.some((x) => x.email === e && x.id !== u.id)) return (S.err = "That email already has an account."); u.email = e; save(); S.f.nemail = ""; S.err = ""; toast("Email changed. (Real build: we confirm it by a code first.)"); },
    savepass: () => { const u = me(), f = S.f; if (u.pass && f.opass !== u.pass) return (S.err = "Your current password is not right."); if (!validPw(f.npass)) return (S.err = "New password: at least 8 characters, with a letter and a number."); u.pass = f.npass; save(); S.f.opass = S.f.npass = ""; S.err = ""; toast("Password saved"); },
    delacct: () => {
      const u = me(); if (!confirm("Delete your account? This cannot be undone.")) return "noredraw";
      if (u.tid) { delete DB.teachers[u.tid]; DB.slots = DB.slots.filter((x) => x.tc !== u.tid); }
      DB.users = DB.users.filter((x) => x.id !== u.id); save(); A.signout(); toast("Your account is deleted");
    },
    away: () => { const t = myT(); t.away = !t.away; if (!t.away) t.awayTo = ""; save(); toast(t.away ? "You're on a break. Your classes are hidden." : "Welcome back. Your classes are open again."); },
    awaysave: () => { const t = myT(); t.awayTo = S.f.awayto || ""; save(); toast(t.awayTo ? `Back on ${fmtDate(new Date(t.awayTo + "T00:00:00").getTime())}` : "Saved"); },
    chg: (d) => { const sl = DB.slots.find((x) => x.id === d.v); if (!sl) return;
      if (d.k === "series" && upcomingBooked(sl) === 0) { if (!confirm(`Remove "${sl.t}"? Nobody has booked it.`)) return "noredraw"; DB.slots = DB.slots.filter((x) => x.id !== sl.id); save(); toast("Class removed"); return; }
      S.chg = { sid: sl.id, type: d.k }; S.f = {}; S.err = ""; S.sheet = "chg"; },
    chdate: (d) => { S.f.chdate = d.v; },
    chgsend: () => { const f = S.f, c = S.chg; if (c.type === "date" && !f.chdate) return (S.err = "Pick the date."); if ((f.chwhy || "").trim().length < 8) return (S.err = "Tell the team why, in a few words.");
      (DB.changes = DB.changes || []).push({ id: "c" + Date.now().toString(36), sid: c.sid, tid: myT().id, type: c.type, date: f.chdate || null, reason: f.chwhy.trim(), at: Date.now(), status: "open" }); save(); S.sheet = null; S.f = {}; toast("Sent to the Yogenza team. The class stays on until they decide."); },
    chgsub: (d) => { S.subFor = d.v; S.sheet = "subpick"; },
    subpick: (d) => { const c = DB.changes.find((x) => x.id === S.subFor), sl = DB.slots.find((x) => x.id === c.sid);
      if (c.type === "date") (DB.subs = DB.subs || []).push({ sid: c.sid, date: c.date, tc: d.t }); else sl.tc = d.t;
      c.status = "sub"; c.decidedAt = Date.now(); c.by = d.t; save(); S.sheet = null; toast(`${TT(d.t).name} ${c.type === "date" ? "covers that class" : "now teaches this class"}. Bookings unchanged.`); },
    chgok: (d) => { const c = DB.changes.find((x) => x.id === d.v), sl = DB.slots.find((x) => x.id === c.sid); if (!confirm(c.type === "date" ? "Cancel this date and give every booked student their coin back?" : "Stop this class and give every booked student their coin back?")) return "noredraw";
      const dates = c.type === "date" ? [c.date] : classDates(sl, 60).map((x) => x.date), n = refundClass(c.sid, dates, "the teacher can't teach it");
      if (c.type === "date") (DB.skips = DB.skips || []).push({ sid: c.sid, date: c.date }); else DB.slots = DB.slots.filter((x) => x.id !== c.sid);
      c.status = "approved"; c.decidedAt = Date.now(); save(); toast(`Done. ${n} student${n === 1 ? "" : "s"} in the app got their coin back and a message.`); },
    chgno: (d) => { const c = DB.changes.find((x) => x.id === d.v); c.status = "declined"; c.decidedAt = Date.now(); save(); toast("The teacher is told the class goes ahead."); },
    alertok: () => { const u = me(); (u.alerts || []).shift(); save(); },
    rmclass: (d) => { const s = DB.slots.find((x) => x.id === d.v); if (!s || !confirm(`Remove "${s.t}"? Booked students get their coin or class back.`)) return "noredraw"; DB.slots = DB.slots.filter((x) => x.id !== d.v); save(); toast("Class removed"); },
    reply: (d) => { S.rid = d.r; S.sheet = "reply"; S.f.treply = undefined; S.err = ""; },
    sendreply: () => { const c = DB.complaints.find((x) => x.id === S.rid), txt = String(S.f.treply ?? c.reply ?? "").trim(); if (txt.length < 10) return (S.err = "Please write a little more."); c.reply = txt; c.replyAt = Date.now(); save(); S.sheet = null; S.err = ""; toast("Sent to the Yogenza team"); },
    askt: () => { const c = DB.complaints.find((x) => x.id === S.rid); c.asked = true; save(); toast(`Asked ${TT(c.tid).name} for their side`); },
    irole: (d) => { S.f.irole = d.v; },
    invite: () => { const f = S.f, name = String(f.iname || "").trim(), email = String(f.iemail || "").trim().toLowerCase(); if (!name) return (S.err = "Enter their name."); if (!validEmail(email)) return (S.err = "Enter a valid email."); if (DB.users.some((x) => x.email === email)) return (S.err = "That email already has an account."); const nu = newUser("admin", name, email, PW, "email"); nu.title = f.irole || "Support"; save(); S.sheet = null; S.f = {}; toast(`Invite sent to ${email} (prototype password ${PW})`); },
    ureset: (d) => { const x = DB.users.find((y) => y.id === d.u); toast(`Password reset link sent to ${x.email}`); return "noredraw"; },
    uclose: (d) => { const x = DB.users.find((y) => y.id === d.u); if (!x.closed && !confirm(`Close ${x.name}'s account? They can no longer sign in.`)) return "noredraw"; x.closed = !x.closed; save(); toast(x.closed ? "Account closed" : "Account reopened"); },
    // admin
    atab: (d) => { S.tab = "ateachers"; S.aseg = d.v; },
    aseg: (d) => { S.aseg = d.v; }, rseg: (d) => { S.rseg = d.v; },
    app: (d) => { S.tid = d.t; S.layer = "app"; S.f = {}; },
    tadmin: (d) => { S.tid = d.t; S.layer = "tadmin"; },
    report: (d) => { S.rid = d.r; S.layer = "report"; },
    opencert: (d) => { if (S.blobs[d.n]) window.open(S.blobs[d.n], "_blank"); else toast("Opens the PDF (sample file in this prototype)"); return "noredraw"; },
    vcert: (d) => { const c = TT(S.tid).certs[Number(d.k)]; c.status = c.status === "verified" ? "review" : "verified"; save(); },
    approve: () => { const t = TT(S.tid); t.status = "approved"; t.note = ""; save(); S.layer = null; toast(`${t.name} is approved and can schedule classes`); },
    changes: () => { if (!(S.f.anote || "").trim()) return (S.err = "Write what the teacher should change."); const t = TT(S.tid); t.status = "changes"; t.note = S.f.anote.trim(); save(); S.layer = null; toast("Sent back with your note"); },
    reject: () => { if (!(S.f.anote || "").trim()) return (S.err = "Write a short reason for the teacher."); if (!confirm("Reject this application?")) return; const t = TT(S.tid); t.status = "rejected"; t.note = S.f.anote.trim(); save(); S.layer = null; toast("Application rejected"); },
    hariom: () => { const t = TT(S.tid); t.hariom = !t.hariom; save(); },
    boost: (d) => { const t = TT(S.tid); t.boost = Math.max(-10, Math.min(10, (t.boost || 0) + Number(d.v))); save(); },
    suspend: () => { const t = TT(S.tid); t.suspended = !t.suspended; save(); toast(t.suspended ? "Paused: hidden from students" : "Resumed"); },
    uphold: () => { const c = DB.complaints.find((x) => x.id === S.rid); c.status = "upheld"; const u = DB.users.find((x) => x.id === c.uid); const back = u && !c.refunded; if (back) { wallet(u).packs.push({ id: "k" + Date.now().toString(36), item: "refund", left: 1, exp: 0, per: 0 }); c.refunded = true; } save(); S.layer = null; toast(back ? "Confirmed. The student got a session back." : "Confirmed. It now counts in the ranking."); },
    dismiss: () => { const c = DB.complaints.find((x) => x.id === S.rid); c.status = "dismissed"; save(); S.layer = null; toast("Dismissed. No effect on the teacher."); },
    reopen: () => { const c = DB.complaints.find((x) => x.id === S.rid); c.status = "open"; save(); },
  };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-a]"); if (!el || el.disabled) return;
    if (el.dataset.a === "popclose" && el.classList.contains("popscrim") && e.target.closest("[data-stop]")) return; // taps inside the card
    if (S.pop && el.closest(".popcard") && el.dataset.a !== "popclose") S.pop = null; // its action button also closes it
    if (el.dataset.a === "closesheet" && el.classList.contains("scrim") && e.target.closest("[data-stop]")) return; // taps inside a sheet don't close it
    const fn = A[el.dataset.a]; if (!fn) return;
    if (el.tagName === "A") return;
    const r = fn(el.dataset);
    if (r !== "noredraw") render();
  });

  render();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

// Skill Map: hash-routed views over window.SKILL_DATA.
// Routes: ""  → Yanfaa skills grid, "#ranking" → every earning skill ranked, "#outside" → skills not on Yanfaa, "#method" → rating method, "#s-<id>" / "#o-<id>" → detail page.
const D = window.SKILL_DATA;
const app = document.getElementById("app");
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BASIS = { S: "sampled", O: "outline", L: "listing" };
const BASIS_LONG = { S: "Lessons sampled (video frames) + full outline", O: "Full lesson outline read", L: "Listing only (title, length, instructor)" };

const cls = (n) => (n >= 8 ? "s-good" : n >= 6 ? "s-mid" : n >= 4 ? "s-low" : "s-bad");
const badge = (n, extra = "") => `<span class="score ${cls(n)} ${extra}" aria-label="${n} out of 10">${n}<small>/10</small></span>`;
const pill = (n) => (n ? `<span class="pill ${cls(n)}">${n}/10</span>` : `<span class="pill s-low">—</span>`);
const durMin = (d) => { const m = /^(\d+)h(\d+)$/.exec(d); return m ? +m[1] * 60 + +m[2] : 0; };
const fmtDur = (d) => { const m = durMin(d); const h = Math.floor(m / 60), r = m % 60; return h ? `${h}h ${String(r).padStart(2, "0")}m` : `${r}m`; };
const bestYanfaa = (s) => Math.max(...s.yanfaa.map((c) => c[3]));
const totalYanfaa = (s) => s.yanfaa.reduce((t, c) => t + durMin(c[2]), 0);
const fmtTotal = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
const gap = (s) => (s.free?.rating || 0) - bestYanfaa(s);

let state = { cat: "All", q: "", sort: "potential" };

// ---------- ranking + time to first income ----------
const INCOME = window.SKILL_INCOME;
const MARKET = window.SKILL_MARKET.skills;
const near = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const half = (n) => Math.round(n * 2) / 2;
// Counted jobs → 1–10. Log scale: about 100 Upwork jobs scores 3, 1,000 scores 7, 6,000 scores 10.
const upworkScore = (n) => near(2 + (Math.log10(n) - 1.8) * 4, 1, 10);
const mostaqlScore = (n) => near(2 + Math.log2(n + 1) * 1.55, 1, 10);
[...D.skills, ...D.outside].forEach((s) => {
  const m = MARKET[s.id], i = INCOME[s.id];
  if (!m) return;
  const counted = m.mostaql ? upworkScore(m.jobs) * 0.7 + mostaqlScore(m.mostaql.new5) * 0.3 : upworkScore(m.jobs);
  s.demand = half(counted * 0.6 + s.demand * 0.4); // 40% stays judgment, to cover regular jobs that freelance sites don't show
  // A beginner with no reviews is assumed to need 2.5–5 times the average proposals, at 10 a week, plus 10–25 days to do the work and be paid.
  if (i?.learn) { i.proposals = [m.perHire * 2.5, m.perHire * 5].map((n) => Math.round(n / 5) * 5); i.find = [Math.round(i.proposals[0] * 0.7) + 10, Math.round(i.proposals[1] * 0.7) + 25]; }
});
const isOutside = (s) => D.outside.includes(s);
const hrefOf = (s) => (isOutside(s) ? "#o-" : "#s-") + s.id;
const potential = (s) => Math.round(((s.demand + s.pay) / 2) * 10) / 10;
const earns = (s) => Boolean(INCOME[s.id]?.learn);
const scoreOf = (s) => (earns(s) ? potential(s) : s.overall);
function marketPanel(s) {
  const m = MARKET[s.id];
  if (!m) return "";
  const [e, mid, x] = m.levels, total = e + mid + x, p = INCOME[s.id].proposals;
  return `<section class="panel"><h2>Real job numbers</h2><ul>
    <li><b>${m.jobs.toLocaleString("en-US")}</b> jobs listed on <a href="https://www.upwork.com/freelance-jobs/${m.slug}/" target="_blank" rel="noopener">Upwork's ${esc(m.slug.replace(/-/g, " "))} page</a></li>
    <li>Of ${total} sample jobs there, <b>${e}</b> wanted entry level, ${mid} intermediate and ${x} expert</li>
    <li>About <b>${m.perHire}</b> proposals per hire in this Upwork category${p ? `. With no reviews, expect roughly ${p[0]}–${p[1]}` : ""}</li>
    ${m.mostaql ? `<li>Mostaql: <b>${m.mostaql.new5}</b> new project${m.mostaql.new5 === 1 ? "" : "s"} in about 5 days, with a median of <b>${Math.round(m.mostaql.offers)}</b> offers each</li>` : ""}
  </ul><p class="count" style="margin:0">Counted ${window.SKILL_MARKET.checked}. <a href="#method">Sources and limits</a></p></section>`;
}
const everySkill = [...D.skills, ...D.outside];
const ranked = everySkill.filter(earns).sort((x, y) => potential(y) - potential(x) || y.demand - x.demand || y.ease - x.ease || x.name.localeCompare(y.name));
const rankOf = new Map(ranked.map((s, i) => [s.id, i + 1]));

// One pace for the whole site, stored as hours per week and remembered on this device.
const LIMIT = { day: { min: 0.5, max: 8, step: 0.5 }, week: { min: 3, max: 56, step: 1 } };
const pace = { unit: "day", perWeek: 14 };
try {
  const saved = JSON.parse(localStorage.getItem("pace"));
  if (saved && LIMIT[saved.unit] && saved.perWeek >= 3 && saved.perWeek <= 56) Object.assign(pace, { unit: saved.unit, perWeek: saved.perWeek });
} catch {}
const paceValue = () => (pace.unit === "day" ? Math.max(0.5, Math.round((pace.perWeek / 7) * 2) / 2) : Math.round(pace.perWeek));
const paceText = () => { const v = paceValue(); return `${v} hour${v === 1 ? "" : "s"} a ${pace.unit}`; };

function firstIncome(s) {
  const i = INCOME[s.id];
  if (!i?.learn) return null;
  const learn = i.learn.map((h) => Math.ceil(h / (pace.perWeek / 7)));
  return { learn, find: i.find, total: [learn[0] + i.find[0], learn[1] + i.find[1]] };
}
const middle = (s) => { const f = firstIncome(s); return f ? (f.total[0] + f.total[1]) / 2 : Infinity; };
const range = ([x, y]) => (x === y ? `${x}` : `${x}–${y}`);
const dateIn = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" }); };
const watchDays = (min) => { const n = Math.ceil(min / 60 / (pace.perWeek / 7)); return `${n} day${n === 1 ? "" : "s"}`; };

function paceControl() {
  const l = LIMIT[pace.unit];
  return `<div class="pace">
    <div class="pace-top"><label for="pace">My time: <output id="pace-out" for="pace">${paceText()}</output></label>
      <div class="unit" role="group" aria-label="Count hours per">${["day", "week"].map((x) => `<button type="button" data-unit="${x}" aria-pressed="${pace.unit === x}">Per ${x}</button>`).join("")}</div></div>
    <input id="pace" type="range" min="${l.min}" max="${l.max}" step="${l.step}" value="${paceValue()}" aria-valuetext="${paceText()}">
  </div>`;
}
function refreshPace() {
  const out = document.getElementById("pace-out"), input = document.getElementById("pace");
  if (out) out.textContent = paceText();
  if (input) input.setAttribute("aria-valuetext", paceText());
  document.querySelectorAll("[data-fi]").forEach((e) => { const f = firstIncome(everySkill.find((s) => s.id === e.dataset.fi)); e.textContent = f ? `${range(f.total)} days` : "Not on its own"; });
  document.querySelectorAll("[data-watch]").forEach((e) => { e.textContent = watchDays(+e.dataset.watch); });
  const box = document.querySelector("[data-fi-detail]");
  if (box) {
    const f = firstIncome(everySkill.find((s) => s.id === box.dataset.fiDetail));
    const from = dateIn(f.total[0]), to = dateIn(f.total[1]);
    box.innerHTML = `<p class="days"><b>${range(f.total)}</b> days to first income</p>
      <p class="count">That's around ${from === to ? from : `${from} to ${to}`} if you start today and keep this pace.</p>
      <dl><dt>Learning and practice</dt><dd>${range(f.learn)} days</dd><dt>Finding the first client or job, and getting paid</dt><dd>${range(f.find)} days</dd></dl>`;
  }
}
// onSettle runs when the slider is released or the unit changes, so lists don't reorder while it's being dragged.
function bindPace(onSettle = () => {}) {
  const input = document.getElementById("pace");
  const save = () => { try { localStorage.setItem("pace", JSON.stringify(pace)); } catch {} };
  input.addEventListener("input", () => { pace.perWeek = pace.unit === "day" ? +input.value * 7 : +input.value; refreshPace(); save(); });
  input.addEventListener("change", onSettle);
  document.querySelectorAll("[data-unit]").forEach((b) => b.addEventListener("click", () => {
    pace.unit = b.dataset.unit;
    const l = LIMIT[pace.unit], v = paceValue();
    Object.assign(input, { min: l.min, max: l.max, step: l.step, value: v });
    pace.perWeek = pace.unit === "day" ? v * 7 : v;
    document.querySelectorAll("[data-unit]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    refreshPace(); save(); onSettle();
  }));
  refreshPace();
}

let rankSort = "potential";
function renderRanking() {
  setTab("ranking");
  const helpers = everySkill.filter((s) => !earns(s)).sort((x, y) => x.name.localeCompare(y.name));
  app.innerHTML = `
    <section class="hero"><span class="eyebrow">${ranked.length} skills that can earn money</span><h1>Ranked by demand and pay</h1>
      <p class="lede">The score is the average of demand and pay. Drag the slider to see how long each skill could take before it pays you for the first time.</p></section>
    <section class="panel">${paceControl()}</section>
    <div class="controls"><label for="rsort" class="count">Order</label><select id="rsort" class="sort"><option value="potential">Demand and pay</option><option value="fast">Fastest first income</option></select></div>
    <ol class="ranks" id="ranks"></ol>
    <p class="count">These are estimates, not promises. <a href="#method">How they're calculated</a></p>
    <section class="panel"><h2>Useful, but won't earn money alone</h2><ul class="helpers">${helpers.map((s) => `<li><a href="${hrefOf(s)}">${esc(s.name)}</a>: ${esc(INCOME[s.id].why)}</li>`).join("")}</ul></section>`;
  const draw = () => {
    const list = rankSort === "fast" ? [...ranked].sort((x, y) => middle(x) - middle(y) || rankOf.get(x.id) - rankOf.get(y.id)) : ranked;
    document.getElementById("ranks").innerHTML = list.map((s) => `<li><a href="${hrefOf(s)}">
      <span class="no">#${rankOf.get(s.id)}</span>
      <span class="who"><b>${esc(s.name)}</b><small>Demand ${s.demand} · Pay ${s.pay}${isOutside(s) ? " · Not on Yanfaa" : ""}</small></span>
      <span class="when"><b data-fi="${s.id}"></b> <small>to first income</small></span>
      <span class="pill ${cls(potential(s))}">${potential(s)}/10</span></a></li>`).join("");
    refreshPace();
  };
  document.getElementById("rsort").value = rankSort;
  document.getElementById("rsort").addEventListener("change", (e) => { rankSort = e.target.value; draw(); });
  draw();
  bindPace(() => { if (rankSort === "fast") draw(); });
}

function setTab(name) {
  document.querySelectorAll(".tabs a").forEach((a) => {
    if (a.dataset.tab === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}

// ---------- grid ----------
function card(s, outside) {
  const href = (outside ? "#o-" : "#s-") + s.id;
  const stats = outside
    ? `<div><span>Demand</span><b>${s.demand}/10</b></div><div><span>Pay</span><b>${s.pay}/10</b></div><div><span>Best free</span><b>${s.free.rating || "—"}${s.free.rating ? "/10" : ""}</b></div>`
    : `<div><span>Best on Yanfaa</span><b>${bestYanfaa(s)}/10</b></div><div><span>Best free</span><b>${s.free.rating || "—"}${s.free.rating ? "/10" : ""}</b></div><div><span>Courses</span><b>${s.yanfaa.length}</b></div>`;
  return `<a class="card" href="${href}">
    <div class="card-head"><div><div class="cat">${rankOf.has(s.id) ? `#${rankOf.get(s.id)} · ` : ""}${esc(outside ? "Not on Yanfaa" : s.cat)}</div><h3>${esc(s.name)}</h3></div>${badge(scoreOf(s))}</div>
    <p>${esc(s.summary)}</p>
    <div class="mini">${stats}</div>
    <div class="fi">First income: <b data-fi="${s.id}"></b></div></a>`;
}

function renderGrid() {
  setTab("yanfaa");
  const cats = ["All", ...D.categories];
  app.innerHTML = `
    <section class="hero">
      <span class="eyebrow">${D.skills.reduce((t, s) => t + s.yanfaa.length, 0)} Yanfaa courses · ${D.skills.length} skills · checked ${D.checked}</span>
      <h1>Every Yanfaa career course, rated</h1>
      <p class="lede">Each skill gets a score from its demand and pay, then every Yanfaa course on it gets its own content score, next to the best free and paid alternatives. Open a skill for requirements, pros and cons.</p>
    </section>
    <div class="controls">
      <input id="q" class="search" type="search" aria-label="Search skills or course titles" placeholder="Search skills or course titles…" value="${esc(state.q)}" autocomplete="off">
      <label for="sort" class="count">Sort</label>
      <select id="sort" class="sort">
        <option value="potential">Demand and pay</option>
        <option value="gap">Free beats Yanfaa by most</option>
        <option value="yanfaa">Best Yanfaa course</option>
        <option value="speed">Fastest to first income</option>
      </select>
    </div>
    <section class="panel">${paceControl()}</section>
    <div class="chips" role="group" aria-label="Category">${cats.map((c) => `<button class="chip" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c)}</button>`).join("")}</div>
    <div class="count" id="count"></div>
    <section class="grid" id="grid"></section>`;
  document.getElementById("sort").value = state.sort;
  const draw = () => {
    const q = state.q.trim().toLowerCase();
    let list = D.skills.filter((s) => (state.cat === "All" || s.cat === state.cat) &&
      (!q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.yanfaa.some((c) => c[1].toLowerCase().includes(q))));
    const place = (s) => rankOf.get(s.id) ?? Infinity;
    const key = { potential: (s) => -place(s), gap: gap, yanfaa: bestYanfaa, speed: (s) => -middle(s) }[state.sort];
    list.sort((a, b) => { const x = key(a), y = key(b); return (x === y ? 0 : y > x ? 1 : -1) || b.overall - a.overall; });
    document.getElementById("count").textContent = `${list.length} skill${list.length === 1 ? "" : "s"}`;
    document.getElementById("grid").innerHTML = list.map((s) => card(s, false)).join("") || `<div class="empty">No skill or course matches “${esc(state.q)}”.</div>`;
    refreshPace();
  };
  draw();
  bindPace(() => { if (state.sort === "speed") draw(); });
  document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value; draw(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; draw(); });
  app.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
    state.cat = b.dataset.cat;
    app.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw();
  }));
}

function renderOutside() {
  setTab("outside");
  const list = [...D.outside].sort((a, b) => rankOf.get(a.id) - rankOf.get(b.id));
  app.innerHTML = `
    <section class="hero">
      <span class="eyebrow">${list.length} skills · not taught on Yanfaa</span>
      <h1>Worth it, but not on Yanfaa</h1>
      <p class="lede">High-demand or well-paid skills that Yanfaa doesn't cover (or barely touches), with the best way to learn each.</p>
    </section>
    <section class="panel">${paceControl()}</section>
    <section class="grid">${list.map((s) => card(s, true)).join("")}</section>`;
  bindPace();
}

// ---------- detail ----------
function altBlock(a, kind) {
  if (!a || !a.name || a.name === "—") return `<div class="alt"><div class="alt-head"><span class="tag">${kind}</span></div><p class="count">No recommendation.</p></div>`;
  const notNeeded = /^Not (needed|recommended)/.test(a.name);
  return `<div class="alt">
    <div class="alt-head"><div><span class="tag">${kind}</span><h3>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name)}</a>` : esc(a.name)}</h3></div>${a.rating ? badge(a.rating) : ""}</div>
    ${notNeeded ? "" : `<dl>${kind === "Paid" ? `<dt>Price</dt><dd>${esc(a.price)}</dd>` : `<dt>Price</dt><dd>Free</dd>`}<dt>Duration</dt><dd>${esc(a.duration)}</dd></dl>`}
    ${a.note ? `<p class="count" style="margin:0">${esc(a.note)}</p>` : ""}
  </div>`;
}

function verdict(s) {
  const by = bestYanfaa(s), fr = s.free?.rating || 0;
  if (!fr) return `<b>Verdict:</b> Yanfaa's best course here scores ${by}/10.`;
  if (fr - by >= 3) return `<b>Verdict:</b> Skip Yanfaa for this. The free alternative (${fr}/10) is much stronger than Yanfaa's best (${by}/10).`;
  if (fr - by >= 1) return `<b>Verdict:</b> The free alternative (${fr}/10) is better; Yanfaa's best (${by}/10) works as a quick Arabic intro.`;
  return `<b>Verdict:</b> Yanfaa holds up here: its best course (${by}/10) is as good as the free option (${fr}/10).`;
}

function renderDetail(s, outside) {
  setTab(outside ? "outside" : "yanfaa");
  const bars = [["Demand", s.demand], ["Pay", s.pay], ["Ease to learn", s.ease]]
    .map(([k, v]) => `<div class="bar"><div class="bar-top"><span>${k}</span><b>${v}/10</b></div><div class="track"><i style="width:${v * 10}%"></i></div></div>`).join("");
  const li = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="count" style="margin:0">—</p>`);
  const courses = outside ? "" : `
    <section class="panel">
      <h2>Yanfaa courses on this (${s.yanfaa.length} · ${fmtTotal(totalYanfaa(s))} total)</h2>
      <div class="legend"><span><span class="basis">sampled</span> ${BASIS_LONG.S}</span><span><span class="basis">outline</span> ${BASIS_LONG.O}</span><span><span class="basis">listing</span> ${BASIS_LONG.L}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Course</th><th>Length</th><th>At my pace</th><th>Content</th><th>Based on</th><th>Notes</th></tr></thead>
        <tbody>${[...s.yanfaa].sort((a, b) => b[3] - a[3]).map((c) => `<tr>
          <td class="title" dir="auto"><a href="https://yanfaa.com/eg/single/${c[0]}" target="_blank" rel="noopener">${esc(c[1])}</a></td>
          <td class="num">${fmtDur(c[2])}</td><td class="num" data-watch="${durMin(c[2])}"></td><td>${pill(c[3])}</td><td><span class="basis" title="${esc(BASIS_LONG[c[4]])}">${BASIS[c[4]]}</span></td><td class="note">${esc(c[5])}</td></tr>`).join("")}</tbody>
      </table></div>
    </section>`;
  const inc = INCOME[s.id];
  const money = inc.learn ? `
    <div class="cols">
      <section class="panel calc"><h2>When could this pay me?</h2>${paceControl()}<div data-fi-detail="${s.id}" aria-live="polite"></div>
        <p class="count">An estimate from beginner level, not a promise. Nobody pays automatically after the learning days: you still have to apply or contact people.</p></section>
      <section class="panel"><h2>Ways to earn from it</h2>${li(inc.ways)}${inc.note ? `<p class="verdict">${esc(inc.note)}</p>` : ""}</section>
    </div>
    ${marketPanel(s)}` : `
    <section class="panel"><h2>Can it pay me?</h2><p style="margin:0">${esc(inc.why)}</p>${outside ? "" : paceControl()}</section>`;
  app.innerHTML = `
    <a class="back" href="${outside ? "#outside" : "#"}">← ${outside ? "Not on Yanfaa" : "All skills"}</a>
    <section class="skill-head">
      <div><span class="eyebrow">${rankOf.has(s.id) ? `Rank ${rankOf.get(s.id)} of ${ranked.length} · ` : ""}${esc(outside ? "Not on Yanfaa" : s.cat)}</span><h1>${esc(s.name)}</h1><p class="lede">${esc(s.summary)}</p></div>
      ${badge(scoreOf(s), "big")}
    </section>
    ${outside ? "" : `<p class="verdict">${verdict(s)}</p>`}
    <div class="bars">${bars}</div>
    ${money}
    <div class="cols">
      <div style="display:grid;gap:18px;min-width:0">
        <section class="panel"><h2>What you need</h2>${li(s.requirements)}</section>
        <section class="panel lists">
          <div class="pros"><h3>Pros</h3>${li(s.pros)}</div>
          <div class="cons"><h3>Cons</h3>${li(s.cons)}</div>
        </section>
        ${s.extras && s.extras.length ? `<section class="panel"><h2>Also worth knowing</h2>${li(s.extras)}</section>` : ""}
      </div>
      <section class="panel"><h2>Better ways to learn it</h2>${altBlock(s.free, "Free")}${altBlock(s.paid, "Paid")}</section>
    </div>
    ${courses}`;
  if (document.getElementById("pace")) bindPace();
  window.scrollTo({ top: 0 });
}

function renderMethod() {
  setTab("method");
  const n = { S: 0, O: 0, L: 0 };
  D.skills.forEach((s) => s.yanfaa.forEach((c) => n[c[4]]++));
  app.innerHTML = `<section class="prose">
    <span class="eyebrow">Method · checked ${D.checked}</span>
    <h1>How it's rated</h1>
    <h2>Score and ranking</h2>
    <p>The score is the average of demand and pay. Ties go to higher demand, then to the easier skill. Skills that don't earn on their own aren't ranked, and their number is only how useful they seem.</p>
    <p><b>Demand</b> is 60% counted jobs and 40% judgment. The counts come from <a href="https://www.upwork.com/freelance-jobs/" target="_blank" rel="noopener">Upwork's public job pages</a> and 524 open <a href="https://mostaql.com/projects" target="_blank" rel="noopener">Mostaql</a> projects, checked ${window.SKILL_MARKET.checked}. Upwork counts for 70% of that where both have data. The judgment part covers regular jobs, which freelance sites don't show. <b>Pay</b> is still a judgment.</p>
    <p>Limits: one job can appear under several Upwork skills, some pages are broader than the skill, only about 10 sample jobs per page show a level, and Mostaql projects were matched by words in their titles.</p>
    <h2>Days to first income</h2>
    <p>Learning days are the estimated practice hours divided by the hours you choose. Then come the days to find a first client or job and receive the money. More hours shorten the learning but not that second part. The practice hours are estimates.</p>
    <p>The waiting time starts from the proposals it takes to get one hire in each Upwork category, 13 to 22 for the skills here, measured by <a href="https://uphunt.io/blog/how-many-proposals-upwork-jobs-get-2026" target="_blank" rel="noopener">UpHunt across 3.6 million jobs</a> (it sells Upwork tools, so read it with that in mind). The rest is assumption: a beginner without reviews needs 2.5 to 5 times as many, sends 10 a week, then needs 10 to 25 days to do the work and be paid. Sending fewer makes it longer, and some people stop before earning anything. Skills without job data use a plain estimate.</p>
    <p>Payment can be slow too: Khamsat, for example, holds earnings for 14 working days. "At my pace" in the course tables is watching time only, without practice.</p>
    <h2>Yanfaa content score</h2>
    <p>How well the course itself teaches, judged from what could be checked. Yanfaa videos have no subtitles, so nothing here is based on hearing the full lessons. Each course is marked with its evidence:</p>
    <ul>
      <li><b>Sampled (${n.S})</b>: frames watched from inside lessons plus the full lesson list.</li>
      <li><b>Outline (${n.O})</b>: full lesson list, lesson count, practical lessons and attachments read from the course page.</li>
      <li><b>Listing (${n.L})</b>: title, length and instructor only. Mostly topics far from earning goals.</li>
    </ul>
    <p>Signals that raised a score: practical lessons and projects, attached files, depth for the topic, a hands-on instructor. Signals that lowered it: very short courses for big topics, untitled lessons ("Lesson 1, 2, 3…"), outdated tools (jQuery, classic WordPress editor, Java-era Android), promotional content.</p>
    <h2>Alternatives and prices</h2>
    <p>Free and paid alternatives are rated on their published syllabus and reputation. Every skill has one free and one paid alternative with a link. Prices marked "verified" were checked on ${D.checked} (Coursera Plus, Scrimba, Shopify, Google Skillshop, and Udemy's Egypt sale price). LinkedIn Learning, Domestika, Laracasts and School of Motion prices come from 2026 third-party sources and say so. Coursera, Udemy, Domestika and LinkedIn Learning links that open a search page are marked that way: pick the highest-rated, most recently updated result. Durations are estimates unless the provider states them.</p>
    <h2>Scope</h2>
    <p>All courses in Yanfaa's IT, Design, Marketing, Business, Content, Photography & Film and Motion Graphics categories (285 courses), plus one sales course from the HR category. Languages, HR soft skills, crafts and fitness were left out on purpose.</p>
  </section>`;
}

function route() {
  const h = location.hash.replace(/^#/, "");
  if (h.startsWith("s-")) { const s = D.skills.find((x) => x.id === h.slice(2)); return s ? renderDetail(s, false) : renderGrid(); }
  if (h.startsWith("o-")) { const s = D.outside.find((x) => x.id === h.slice(2)); return s ? renderDetail(s, true) : renderOutside(); }
  if (h === "ranking") return renderRanking();
  if (h === "outside") return renderOutside();
  if (h === "method") return renderMethod();
  renderGrid();
}
addEventListener("hashchange", route);
route();

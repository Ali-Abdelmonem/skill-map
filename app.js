// Skill Map: hash-routed views over window.SKILL_DATA.
// Routes: ""  → Yanfaa skills grid, "#outside" → skills not on Yanfaa, "#method" → rating method, "#s-<id>" / "#o-<id>" → detail page.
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

let state = { cat: "All", q: "", sort: "overall" };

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
    <div class="card-head"><div><div class="cat">${esc(outside ? "Not on Yanfaa" : s.cat)}</div><h3>${esc(s.name)}</h3></div>${badge(s.overall)}</div>
    <p>${esc(s.summary)}</p>
    <div class="mini">${stats}</div></a>`;
}

function renderGrid() {
  setTab("yanfaa");
  const cats = ["All", ...D.categories];
  app.innerHTML = `
    <section class="hero">
      <span class="eyebrow">${D.skills.reduce((t, s) => t + s.yanfaa.length, 0)} Yanfaa courses · ${D.skills.length} skills · checked ${D.checked}</span>
      <h1>Every Yanfaa career course, rated</h1>
      <p class="lede">Each skill gets an overall score (is it worth learning?), then every Yanfaa course on it gets its own content score, next to the best free and paid alternatives. Open a skill for requirements, pros and cons.</p>
    </section>
    <div class="controls">
      <input id="q" class="search" type="search" aria-label="Search skills or course titles" placeholder="Search skills or course titles…" value="${esc(state.q)}" autocomplete="off">
      <label for="sort" class="count">Sort</label>
      <select id="sort" class="sort">
        <option value="overall">Overall score</option>
        <option value="gap">Free beats Yanfaa by most</option>
        <option value="yanfaa">Best Yanfaa course</option>
        <option value="speed">Fastest to first income</option>
      </select>
    </div>
    <div class="chips" role="group" aria-label="Category">${cats.map((c) => `<button class="chip" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c)}</button>`).join("")}</div>
    <div class="count" id="count"></div>
    <section class="grid" id="grid"></section>`;
  document.getElementById("sort").value = state.sort;
  const draw = () => {
    const q = state.q.trim().toLowerCase();
    let list = D.skills.filter((s) => (state.cat === "All" || s.cat === state.cat) &&
      (!q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q) || s.yanfaa.some((c) => c[1].toLowerCase().includes(q))));
    const key = { overall: (s) => s.overall, gap: gap, yanfaa: bestYanfaa, speed: (s) => s.speed }[state.sort];
    list.sort((a, b) => key(b) - key(a) || b.overall - a.overall);
    document.getElementById("count").textContent = `${list.length} skill${list.length === 1 ? "" : "s"}`;
    document.getElementById("grid").innerHTML = list.map((s) => card(s, false)).join("") || `<div class="empty">No skill or course matches “${esc(state.q)}”.</div>`;
  };
  draw();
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
  const list = [...D.outside].sort((a, b) => b.overall - a.overall);
  app.innerHTML = `
    <section class="hero">
      <span class="eyebrow">${list.length} skills · not taught on Yanfaa</span>
      <h1>Worth it, but not on Yanfaa</h1>
      <p class="lede">High-demand or well-paid skills that Yanfaa doesn't cover (or barely touches), with the best way to learn each.</p>
    </section>
    <section class="grid">${list.map((s) => card(s, true)).join("")}</section>`;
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
  const bars = [["Demand", s.demand], ["Pay", s.pay], ["Ease to learn", s.ease], ["Speed to first income", s.speed]]
    .map(([k, v]) => `<div class="bar"><div class="bar-top"><span>${k}</span><b>${v}/10</b></div><div class="track"><i style="width:${v * 10}%"></i></div></div>`).join("");
  const li = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="count" style="margin:0">—</p>`);
  const courses = outside ? "" : `
    <section class="panel">
      <h2>Yanfaa courses on this (${s.yanfaa.length} · ${fmtTotal(totalYanfaa(s))} total)</h2>
      <div class="legend"><span><span class="basis">sampled</span> ${BASIS_LONG.S}</span><span><span class="basis">outline</span> ${BASIS_LONG.O}</span><span><span class="basis">listing</span> ${BASIS_LONG.L}</span></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Course</th><th>Length</th><th>Content</th><th>Based on</th><th>Notes</th></tr></thead>
        <tbody>${[...s.yanfaa].sort((a, b) => b[3] - a[3]).map((c) => `<tr>
          <td class="title" dir="auto"><a href="https://yanfaa.com/eg/single/${c[0]}" target="_blank" rel="noopener">${esc(c[1])}</a></td>
          <td class="num">${fmtDur(c[2])}</td><td>${pill(c[3])}</td><td><span class="basis" title="${esc(BASIS_LONG[c[4]])}">${BASIS[c[4]]}</span></td><td class="note">${esc(c[5])}</td></tr>`).join("")}</tbody>
      </table></div>
    </section>`;
  app.innerHTML = `
    <a class="back" href="${outside ? "#outside" : "#"}">← ${outside ? "Not on Yanfaa" : "All skills"}</a>
    <section class="skill-head">
      <div><span class="eyebrow">${esc(outside ? "Not on Yanfaa" : s.cat)}</span><h1>${esc(s.name)}</h1><p class="lede">${esc(s.summary)}</p></div>
      ${badge(s.overall, "big")}
    </section>
    ${outside ? "" : `<p class="verdict">${verdict(s)}</p>`}
    <div class="bars">${bars}</div>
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
  window.scrollTo({ top: 0 });
}

function renderMethod() {
  setTab("method");
  const n = { S: 0, O: 0, L: 0 };
  D.skills.forEach((s) => s.yanfaa.forEach((c) => n[c[4]]++));
  app.innerHTML = `<section class="prose">
    <span class="eyebrow">Method · checked ${D.checked}</span>
    <h1>How it's rated</h1>
    <h2>Overall skill score</h2>
    <p>How worth learning the skill is for a CS student in Egypt who wants income: demand (remote + Egyptian market), pay, how easy it is to learn, and how fast it can lead to first income. Each sub-score is shown on the skill page.</p>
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
  if (h === "outside") return renderOutside();
  if (h === "method") return renderMethod();
  renderGrid();
}
addEventListener("hashchange", route);
route();

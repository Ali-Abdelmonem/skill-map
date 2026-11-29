// Lists every free/paid alternative and whether each link responds (HEAD/GET status).
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const all = [...window.SKILL_DATA.skills, ...window.SKILL_DATA.outside];
const missingPaid = all.filter((s) => !s.paid || !s.paid.url).map((s) => s.id);
console.log("skills without a paid link:", missingPaid.join(", ") || "none");
const urls = [...new Set(all.flatMap((s) => [s.free?.url, s.paid?.url]).filter(Boolean))];
(async () => {
  for (const u of urls) {
    try {
      const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 link-check" }, signal: AbortSignal.timeout(15000) });
      if (r.status >= 400) console.log(r.status, u);
    } catch (e) { console.log("ERR", u, e.cause?.code || e.message); }
  }
  console.log("checked", urls.length, "links (only problems are listed above)");
})();

// Checks that every Yanfaa course slug from the 7 scraped categories is in data.js exactly once.
const fs = require("fs");
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const d = window.SKILL_DATA;
const all = fs.readFileSync(path.join(__dirname, "all-slugs.txt"), "utf8").split(/\s+/).filter(Boolean);
const uniq = [...new Set(all)];
const inData = d.skills.flatMap((s) => s.yanfaa.map((c) => c[0]));
const dup = inData.filter((s, i) => inData.indexOf(s) !== i);
const missing = uniq.filter((s) => !inData.includes(s));
const extra = inData.filter((s) => !uniq.includes(s));
console.log(`category listings: ${all.length}, unique: ${uniq.length} | in site: ${inData.length} | skills: ${d.skills.length} | outside: ${d.outside.length}`);
console.log("missing:", missing.join(", ") || "none");
console.log("extra:", extra.join(", ") || "none");
console.log("duplicates:", dup.join(", ") || "none");
const bad = d.skills.flatMap((s) => s.yanfaa.filter((c) => c.length !== 6 || !["S", "O", "L"].includes(c[4])).map((c) => s.id + ":" + c[0]));
console.log("malformed rows:", bad.join(", ") || "none");

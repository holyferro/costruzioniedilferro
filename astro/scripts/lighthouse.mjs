// Uso: node astro/scripts/lighthouse.mjs <baseUrl> [--runs=3] [--json]
// Lighthouse mobile (preset di default), mediana di N run per pagina. Nessuna dipendenza nel repo:
// lancia `npx lighthouse@VERSIONE`. Chrome: CHROME_PATH, altrimenti Google Chrome di macOS.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LIGHTHOUSE = "lighthouse@13.7.0";
const PAGES = [
  "/",
  "/servizi",
  "/realizzazioni",
  "/azienda",
  "/certificazioni",
  "/contatti",
  "/news",
];

const args = process.argv.slice(2);
const base = args.find((a) => /^https?:\/\//.test(a))?.replace(/\/$/, "");
const runs = Number(args.find((a) => a.startsWith("--runs="))?.slice(7) ?? 3);
if (!base || !(runs >= 1)) {
  console.error("Uso: node astro/scripts/lighthouse.mjs <baseUrl> [--runs=3] [--json]");
  process.exit(2);
}

const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (!existsSync(chrome)) {
  console.error(`Chrome non trovato in ${chrome}: imposta CHROME_PATH.`);
  process.exit(2);
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

// Primo articolo linkato da /news.
const html = await (await fetch(`${base}/news`)).text();
const slug = html.match(/href="(\/news\/[^"/?#]+)"/)?.[1];
if (!slug) {
  console.error("Nessun articolo trovato in /news.");
  process.exit(1);
}
const pages = [...PAGES, slug];

const tmp = mkdtempSync(join(tmpdir(), "lh-"));
const rows = [];
for (const path of pages) {
  const runsData = [];
  for (let i = 0; i < runs; i++) {
    const out = join(tmp, `r${rows.length}-${i}.json`);
    execFileSync(
      "npx",
      [
        "--yes",
        LIGHTHOUSE,
        base + path,
        "--output=json",
        `--output-path=${out}`,
        "--only-categories=performance",
        "--chrome-flags=--headless=new --no-sandbox",
        "--quiet",
      ],
      { env: { ...process.env, CHROME_PATH: chrome }, stdio: ["ignore", "ignore", "inherit"] },
    );
    const a = JSON.parse(readFileSync(out, "utf8"));
    const au = a.audits;
    const script = au["resource-summary"].details.items.find((x) => x.resourceType === "script");
    runsData.push({
      perf: Math.round(a.categories.performance.score * 100),
      lcp: au["largest-contentful-paint"].numericValue / 1000,
      tbt: au["total-blocking-time"].numericValue,
      cls: au["cumulative-layout-shift"].numericValue,
      js: (script?.transferSize ?? 0) / 1024,
      total: au["total-byte-weight"].numericValue / 1024,
    });
  }
  const m = (k) => median(runsData.map((r) => r[k]));
  rows.push({
    path,
    perf: m("perf"),
    lcp: m("lcp"),
    tbt: m("tbt"),
    cls: m("cls"),
    js: m("js"),
    total: m("total"),
  });
  console.error(`${path}: perf ${m("perf")}`);
}

if (args.includes("--json")) console.log(JSON.stringify({ base, runs, rows }, null, 2));
else {
  console.log(`Base: ${base} | run per pagina: ${runs} (mediana) | ${LIGHTHOUSE} mobile\n`);
  console.log("| Pagina | Performance | LCP (s) | TBT (ms) | CLS | JS (KB) | Peso totale (KB) |");
  console.log("| --- | --- | --- | --- | --- | --- | --- |");
  for (const r of rows)
    console.log(
      `| \`${r.path}\` | ${r.perf} | ${r.lcp.toFixed(2)} | ${Math.round(r.tbt)} | ${r.cls.toFixed(3)} | ${Math.round(r.js)} | ${Math.round(r.total)} |`,
    );
}

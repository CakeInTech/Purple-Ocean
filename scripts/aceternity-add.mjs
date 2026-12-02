#!/usr/bin/env node
// Install Aceternity UI registry items without the shadcn CLI.
// Usage: node scripts/aceternity-add.mjs <name> [name...]
// Pro items: set ACETERNITY_API_KEY (sent as a Bearer token).
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { execSync } from "node:child_process";

const BASE = process.env.ACETERNITY_REGISTRY ?? "https://ui.aceternity.com/registry";
const headers = process.env.ACETERNITY_API_KEY
  ? { Authorization: `Bearer ${process.env.ACETERNITY_API_KEY}` }
  : {};
const force = process.argv.includes("--force");
const names = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const deps = new Set();
const seen = new Set();

async function add(name) {
  if (seen.has(name)) return;
  seen.add(name);
  const url = name.startsWith("http") ? name : `${BASE}/${name}.json`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status} ${await res.text()}`);
  const item = await res.json();
  (item.dependencies ?? []).forEach((d) => deps.add(d));
  for (const f of item.files ?? []) {
    const rel = (f.target || f.path).replace(/^registry\/[^/]+\//, "");
    const out = join("src", rel.replace(/^src\//, ""));
    try { await access(out); if (!force) { console.log(`skip ${out} (exists)`); continue; } } catch {}
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, f.content);
    console.log(`wrote ${out}`);
  }
  for (const r of item.registryDependencies ?? []) {
    if (r === "utils" || r.endsWith("/utils.json")) continue;
    if (r.startsWith("http") || r.startsWith("@aceternity/")) await add(r.replace("@aceternity/", ""));
  }
}

for (const n of names) await add(n);
if (deps.size) {
  console.log(`npm i ${[...deps].join(" ")}`);
  execSync(`npm i ${[...deps].join(" ")}`, { stdio: "inherit" });
}

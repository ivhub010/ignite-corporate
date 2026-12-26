import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
import pages from "../src/data/pages.js";

const port = process.env.TEST_PORT || "3082";
const base = `http://127.0.0.1:${port}`;
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    port,
  ],
  { stdio: "inherit" },
);

try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try {
      ready = (await fetch(base)).ok;
    } catch {}
    if (ready) break;
    await wait(200);
  }
  assert(ready, "Server failed to start; run npm run build first.");
  for (const { path, title } of pages) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert(html.includes("<h1"), `Missing H1: ${path}`);
    assert(html.includes('rel="canonical"'), `Missing canonical: ${path}`);
    const legacy = path === "/" ? "/index.html" : path + ".html";
    const redirect = await fetch(base + legacy, { redirect: "manual" });
    assert.equal(redirect.status, 308, legacy);
    assert.equal(redirect.headers.get("location"), path);
    console.log("OK:", path, title);
  }
  assert.equal((await fetch(base + "/sitemap.xml")).status, 200);
  assert.equal((await fetch(base + "/robots.txt")).status, 200);
  assert.equal((await fetch(base + "/page-does-not-exist")).status, 404);
  const invalid = await fetch(base + "/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "contact" }),
  });
  assert.equal(invalid.status, 400);
  // Do not submit a valid enquiry during a smoke test: it could send a live email.
  console.log("All HTTP smoke tests passed.");
} finally {
  server.kill();
}

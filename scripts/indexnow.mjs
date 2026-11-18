#!/usr/bin/env node
/**
 * Submits all sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver …).
 * Run after each deployment:  node scripts/indexnow.mjs
 * The key file lives at public/98f115f49ed9491c10f625c78f48c69d.txt and must stay reachable on the live domain.
 */
const host = "www.topcleannord.de";
const key = "98f115f49ed9491c10f625c78f48c69d";

const sitemap = await fetch(`https://${host}/sitemap.xml`).then((res) => res.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});

console.log(`IndexNow: ${urlList.length} URLs → HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exitCode = 1;

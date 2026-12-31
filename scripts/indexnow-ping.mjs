/**
 * IndexNow submission script for BLJ Services.
 * Run after deployment: node scripts/indexnow-ping.mjs
 */

const HOST = "bljservices.com";
const KEY = "ddc9c0bfe89a4e9f8c01ad7fad564aab";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function run() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap: ${res.status}`);
  }
  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);

  if (urls.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
  });

  console.log(`IndexNow response: ${response.status} ${response.statusText}`);
  if (!response.ok) {
    const body = await response.text();
    console.error(body);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

// Run AFTER the fire escape + restoration pages are deployed:
//   node scripts/indexnow-fire-restoration.mjs          (pings Bing/Yandex/Seznam via IndexNow)
//   node scripts/indexnow-fire-restoration.mjs --dry    (only checks the pages are live)
// Checks the key file and that every URL answers 200 on the live site before pinging.
const HOST = "kingsironworks.com";
const KEY = "bc739e7c351aafd93302a2166e58ee0a"; // public/bc739e7c351aafd93302a2166e58ee0a.txt

const PATHS = [
  "/fire-escape",
  "/fire-escape/inspection-certification",
  "/fire-escape/repair",
  "/fire-escape/painting-coating",
  "/fire-escape/installation-replacement",
  "/fire-escape/boston",
  "/fire-escape/cambridge",
  "/fire-escape/somerville",
  "/fire-escape/lynn",
  "/fire-escape/worcester",
  "/building-restoration",
  "/building-restoration/railing-restoration",
  "/building-restoration/wrought-iron-fence-gate-restoration",
  "/building-restoration/historic-ironwork",
  "/building-restoration/sandblasting-powder-coating",
  "/worcester",
  "/north-shore",
  "/sitemap.xml",
];
const urls = PATHS.map((p) => `https://${HOST}${p}`);

const key = await fetch(`https://${HOST}/${KEY}.txt`);
if (key.status !== 200 || (await key.text()).trim() !== KEY) {
  console.error(`IndexNow key file is not live on ${HOST} (HTTP ${key.status}).`);
  process.exit(1);
}

const notLive = [];
for (const u of urls) {
  const r = await fetch(u, { redirect: "manual" });
  if (r.status !== 200) notLive.push(`${r.status} ${u}`);
}
if (notLive.length) {
  console.error("Not live yet, deploy first:\n" + notLive.join("\n"));
  process.exit(1);
}
console.log(`All ${urls.length} URLs answer 200.`);
if (process.argv.includes("--dry")) process.exit(0);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URLs (200 or 202 = accepted).`);

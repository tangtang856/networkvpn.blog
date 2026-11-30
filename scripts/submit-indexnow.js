/**
 * IndexNow Submission Utility - scripts/submit-indexnow.js
 * Submits updated URLs to Bing & IndexNow API endpoints with logging and retry
 */

const https = require("https");
const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const INDEXNOW_JSON_PATH = path.join(ROOT_DIR, "indexnow.json");

if (!fs.existsSync(INDEXNOW_JSON_PATH)) {
  console.error("Error: indexnow.json not found. Run 'npm run build' first.");
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(INDEXNOW_JSON_PATH, "utf-8"));

// Support command-line arguments: single URL or all
const args = process.argv.slice(2);
let urlsToSubmit = config.urlList;

if (args.length > 0) {
  urlsToSubmit = args;
  console.log(`Submitting specific URLs: ${urlsToSubmit.join(", ")}`);
} else {
  console.log(`Preparing to submit ${urlsToSubmit.length} URLs from indexnow.json to Bing IndexNow...`);
}

const payload = JSON.stringify({
  host: config.host,
  key: config.key,
  keyLocation: config.keyLocation,
  urlList: urlsToSubmit
});

const endpoints = [
  { host: "api.indexnow.org", path: "/indexnow" },
  { host: "www.bing.com", path: "/indexnow" }
];

function submitToEndpoint(endpoint, payloadStr, retries = 2) {
  return new Promise((resolve) => {
    const options = {
      hostname: endpoint.host,
      port: 443,
      path: endpoint.path,
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Length": Buffer.byteLength(payloadStr)
      },
      timeout: 10000
    };

    const req = https.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => {
        console.log(`[${endpoint.host}] Response Status: ${res.statusCode} ${res.statusMessage}`);
        if (res.statusCode === 200 || res.statusCode === 202) {
          console.log(`[${endpoint.host}] Success! IndexNow payload accepted.`);
          resolve(true);
        } else {
          console.warn(`[${endpoint.host}] Response body: ${body}`);
          resolve(false);
        }
      });
    });

    req.on("error", (err) => {
      console.error(`[${endpoint.host}] Network error: ${err.message}`);
      if (retries > 0) {
        console.log(`[${endpoint.host}] Retrying... (${retries} attempts left)`);
        setTimeout(() => {
          submitToEndpoint(endpoint, payloadStr, retries - 1).then(resolve);
        }, 1500);
      } else {
        resolve(false);
      }
    });

    req.write(payloadStr);
    req.end();
  });
}

async function run() {
  console.log("=== Submitting to IndexNow Service ===");
  console.log(`Host: ${config.host}`);
  console.log(`Key: ${config.key}`);
  console.log(`Key Location: ${config.keyLocation}`);
  
  for (const ep of endpoints) {
    await submitToEndpoint(ep, payload);
  }

  console.log("\nNotice: IndexNow informs search engines of content changes, but search engine indexing depends on Bing Webmaster crawl quota.");
}

run();

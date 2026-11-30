/**
 * SEO Audit Script - scripts/audit-seo.js
 * Comprehensive automated SEO & Content QA audit
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const DOMAIN = "https://networkvpn.blog";

const results = {
  totalPages: 0,
  titles: new Map(),
  descriptions: new Map(),
  h1Map: new Map(),
  errors: [],
  warnings: []
};

function auditHtml(filePath) {
  results.totalPages++;
  const relPath = path.relative(ROOT_DIR, filePath).replace(/\\/g, "/");
  const html = fs.readFileSync(filePath, "utf-8");

  // 1. Check for unreplaced template variables like {{...}}
  if (/\{\{[^}]+\}\}/.test(html)) {
    results.errors.push(`[${relPath}] Contains unreplaced placeholder variables ({{...}})`);
  }

  // 2. Check Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    results.errors.push(`[${relPath}] Missing <title> tag`);
  } else {
    const title = titleMatch[1].trim();
    if (results.titles.has(title)) {
      results.warnings.push(`[${relPath}] Duplicate title: "${title}" (also in ${results.titles.get(title)})`);
    } else {
      results.titles.set(title, relPath);
    }
  }

  // 3. Check Meta Description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    results.errors.push(`[${relPath}] Missing <meta name="description">`);
  }

  // 4. Check H1 Count (Strictly 1 H1 per page)
  const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    results.errors.push(`[${relPath}] Missing <h1> tag`);
  } else if (h1Matches.length > 1) {
    results.errors.push(`[${relPath}] Multiple <h1> tags found (${h1Matches.length})`);
  }

  // 5. Check Canonical URL
  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
  if (!canonicalMatch) {
    results.errors.push(`[${relPath}] Missing <link rel="canonical">`);
  } else {
    const canUrl = canonicalMatch[1];
    if (!canUrl.startsWith(DOMAIN)) {
      results.errors.push(`[${relPath}] Invalid Canonical URL "${canUrl}". Must start with ${DOMAIN}`);
    }
  }

  // 6. Check Robots Meta
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  if (!robotsMatch) {
    results.warnings.push(`[${relPath}] Missing <meta name="robots">`);
  }

  // 7. Check Schema JSON-LD
  const schemaMatch = html.match(/<script type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/i);
  if (schemaMatch) {
    try {
      const parsed = JSON.parse(schemaMatch[1]);
      if (!parsed["@context"]) {
        results.errors.push(`[${relPath}] Schema JSON-LD missing @context`);
      }
    } catch (e) {
      results.errors.push(`[${relPath}] Invalid Schema JSON-LD: ${e.message}`);
    }
  }

  // 8. Check empty body
  if (html.length < 500) {
    results.errors.push(`[${relPath}] Page content suspiciously small (${html.length} bytes)`);
  }
}

function scanDir(dir) {
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (item !== "node_modules" && item !== ".git" && item !== "scripts" && item !== "docs" && item !== "src") {
        scanDir(fullPath);
      }
    } else if (item.endsWith(".html")) {
      auditHtml(fullPath);
    }
  }
}

console.log("=== Running Automated SEO & Technical Audit ===");
scanDir(ROOT_DIR);

// Check Sitemap & Robots
const sitemapPath = path.join(ROOT_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  results.errors.push("Missing sitemap.xml");
} else {
  const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");
  if (!sitemapContent.includes(DOMAIN)) {
    results.errors.push("sitemap.xml does not contain official domain");
  }
}

const robotsPath = path.join(ROOT_DIR, "robots.txt");
if (!fs.existsSync(robotsPath)) {
  results.errors.push("Missing robots.txt");
} else {
  const robotsContent = fs.readFileSync(robotsPath, "utf-8");
  if (!robotsContent.includes("Sitemap:")) {
    results.errors.push("robots.txt missing Sitemap directive");
  }
}

console.log(`Audited ${results.totalPages} pages.`);
console.log(`Errors: ${results.errors.length}`);
console.log(`Warnings: ${results.warnings.length}`);

if (results.errors.length > 0) {
  console.error("FAIL: SEO Audit Errors:");
  results.errors.forEach(e => console.error(" - " + e));
  process.exit(1);
} else {
  console.log("SUCCESS: All SEO technical criteria PASSED with 0 errors!");
  if (results.warnings.length > 0) {
    console.log("Notices:");
    results.warnings.forEach(w => console.log(" ~ " + w));
  }
}

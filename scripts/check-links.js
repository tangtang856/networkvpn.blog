/**
 * Check Links QA Script - scripts/check-links.js
 * Strictly validates that:
 * 1. No internal links start with '/' (must be 100% relative)
 * 2. All relative link targets actually exist on disk (zero broken links)
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
let errors = [];
let checkedLinksCount = 0;
let filesCount = 0;

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const fileDir = path.dirname(filePath);
  filesCount++;

  // Regex to find href and src attributes
  const linkRegex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    const rawLink = match[1];

    // Skip external links, fragments, mailto, tel, javascript
    if (
      rawLink.startsWith("http://") ||
      rawLink.startsWith("https://") ||
      rawLink.startsWith("mailto:") ||
      rawLink.startsWith("tel:") ||
      rawLink.startsWith("#") ||
      rawLink.startsWith("javascript:") ||
      rawLink.startsWith("data:")
    ) {
      continue;
    }

    checkedLinksCount++;

    // 1. Strict check: MUST NOT start with a leading slash '/'
    if (rawLink.startsWith("/")) {
      errors.push({
        file: path.relative(ROOT_DIR, filePath),
        link: rawLink,
        error: "VIOLATION: Leading slash found. Must use relative path."
      });
      continue;
    }

    // Strip hash and query parameters
    const cleanLink = rawLink.split("#")[0].split("?")[0];
    if (!cleanLink) continue; // Just an in-page anchor

    // 2. Resolve relative path to disk
    const targetDiskPath = path.resolve(fileDir, cleanLink);
    if (!fs.existsSync(targetDiskPath)) {
      errors.push({
        file: path.relative(ROOT_DIR, filePath),
        link: rawLink,
        resolvedPath: path.relative(ROOT_DIR, targetDiskPath),
        error: "BROKEN LINK: Target file does not exist on disk."
      });
    }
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
      checkFile(fullPath);
    }
  }
}

console.log("=== Checking Relative Paths and Internal Links ===");
scanDir(ROOT_DIR);

console.log(`Checked ${filesCount} HTML files.`);
console.log(`Verified ${checkedLinksCount} internal relative links.`);

if (errors.length > 0) {
  console.error(`FAILED: Found ${errors.length} link issues:`);
  errors.forEach(err => {
    console.error(`- [${err.file}] ${err.link} -> ${err.error}`);
  });
  process.exit(1);
} else {
  console.log("SUCCESS: All links strictly use valid relative paths, 0 leading slashes, 0 broken links!");
}

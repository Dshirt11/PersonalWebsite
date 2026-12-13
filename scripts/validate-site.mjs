import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteRoot = path.resolve(projectRoot, process.argv[2] ?? ".");
const errors = [];
const requiredFiles = [
  "index.html",
  "about.html",
  "cv.html",
  "projects.html",
  "experiences/future-mobility-campus-ireland.html",
  "experiences/jaguar-land-rover.html",
  "experiences/hospitality.html",
  "assets/css/styles.css",
  "assets/js/script.js",
  "assets/documents/CV.docx",
];

function readSiteFile(relativePath) {
  const filePath = path.join(siteRoot, relativePath);
  if (!existsSync(filePath)) {
    errors.push(`Missing required file: ${relativePath}`);
    return null;
  }
  return readFileSync(filePath, "utf8");
}

function checkReference(reference, sourcePath) {
  const value = reference.trim();
  if (!value || value.startsWith("#") || value.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(value)) {
    return;
  }

  const pathname = decodeURIComponent(value.split(/[?#]/, 1)[0]);
  if (!pathname) {
    return;
  }

  const targetPath = pathname.startsWith("/")
    ? path.resolve(siteRoot, `.${pathname}`)
    : path.resolve(path.dirname(sourcePath), pathname);
  const relativePath = path.relative(siteRoot, targetPath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    errors.push(`Reference escapes the site directory: ${value} (${path.relative(siteRoot, sourcePath)})`);
  } else if (!existsSync(targetPath)) {
    errors.push(`Missing local reference: ${value} (${path.relative(siteRoot, sourcePath)})`);
  }
}

for (const file of requiredFiles) {
  readSiteFile(file);
}

for (const relativePath of [
  "index.html",
  "about.html",
  "cv.html",
  "projects.html",
  "experiences/future-mobility-campus-ireland.html",
  "experiences/jaguar-land-rover.html",
  "experiences/hospitality.html",
]) {
  const html = readSiteFile(relativePath);
  if (html) {
    const sourcePath = path.join(siteRoot, relativePath);
    for (const match of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
      checkReference(match[1], sourcePath);
    }
  }
}

const script = readSiteFile("assets/js/script.js");
if (script) {
  const sourcePath = path.join(siteRoot, "index.html");
  for (const match of script.matchAll(/\bimage\s*:\s*["']([^"']+)["']/g)) {
    checkReference(match[1], sourcePath);
  }
}

const stylesheet = readSiteFile("assets/css/styles.css");
if (stylesheet) {
  const sourcePath = path.join(siteRoot, "assets/css/styles.css");
  for (const match of stylesheet.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)]*))\s*\)/gi)) {
    checkReference(match[1] ?? match[2] ?? match[3], sourcePath);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Site files and local references are valid: ${path.relative(projectRoot, siteRoot) || "."}`);
}

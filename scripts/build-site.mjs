import { copyFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "_site");
const siteFiles = [
  "index.html",
  "cv.html",
  "projects.html",
  "assets/css/styles.css",
  "assets/js/script.js",
  "assets/images/tempPhoto.jpeg",
  "assets/images/robot.jpeg",
  "assets/images/whopHackathon.jpeg",
  "assets/images/tinesHackathon.jpg",
  "assets/images/astroProject.png",
  "assets/images/compOrg.png",
  "assets/images/brirgit.jpg",
  "assets/images/eoin.jpg",
  "assets/images/george.jpg",
  "assets/images/shannonCapital.jpeg",
  "assets/images/sinead.jpg",
  "assets/documents/CV.docx",
];

await rm(outputDirectory, { recursive: true, force: true });

for (const file of siteFiles) {
  const destination = path.join(outputDirectory, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(path.join(projectRoot, file), destination);
}

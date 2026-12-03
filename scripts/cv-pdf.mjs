// Prints /cv to public/cv/jubril-olalekan-cv.pdf with headless Chrome.
// Usage: build with NEXT_PUBLIC_SITE_URL set to the live URL, start on port 3100, then `npm run cv:pdf`.
import { execFileSync } from "node:child_process";
import path from "node:path";

const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const url = process.env.CV_URL ?? "http://localhost:3100/cv";
const out = path.resolve("public/cv/jubril-olalekan-cv.pdf");

execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${out}`,
  url,
], { stdio: "inherit" });
console.log(`Wrote ${out}`);

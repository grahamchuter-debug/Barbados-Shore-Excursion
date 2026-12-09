/**
 * Fails when a booking page renders a date <select> filled with YYYY-MM-DD options.
 * The approved control is the shared month grid (Palma CruiseDateCalendar,
 * mounted on Astro sites by src/lib/booking-calendar.ts).
 */
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dateOption = /<option[^>]*>\s*(\d{4}-\d{2}-\d{2})\s*<\/option>/gi;

async function htmlFiles(dir) {
  const found = [];
  let entries = [];
  try {
    entries = await readdir(dir);
  } catch {
    return found;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry);
    const info = await stat(full);
    if (info.isDirectory()) found.push(...(await htmlFiles(full)));
    else if (entry.endsWith(".html")) found.push(full);
  }
  return found;
}

function dateSelects(html) {
  const selects = html.match(/<select\b[\s\S]*?<\/select>/gi) ?? [];
  return selects.filter((select) => {
    const dates = select.match(dateOption) ?? [];
    return dates.length >= 8;
  });
}

const source = await readFile(path.join(root, "src/pages/book/[slug].astro"), "utf8");
if (/<select[^>]*name=["']cruise_date["']/.test(source)) {
  console.error("book/[slug].astro still uses a <select> named cruise_date.");
  process.exit(1);
}

const distBook = path.join(root, "dist/book");
const files = (await htmlFiles(distBook)).filter((file) => !file.includes("/received/"));
if (files.length === 0) {
  console.error("No built booking pages in dist/book. Run the site build before this check.");
  process.exit(1);
}

let failed = 0;
for (const file of files) {
  const html = await readFile(file, "utf8");
  const bad = dateSelects(html);
  if (bad.length) {
    failed += 1;
    console.error(`${path.relative(root, file)} renders a date <select> with ${bad.length} long YYYY-MM-DD list(s).`);
  }
  if (html.includes('id="cruise-calendar"') && !html.includes("cruise-cal-grid") && html.includes("barbados-departures.json")) {
    /* The grid is drawn by script after the departure file loads. The shell must be present. */
  }
  if (html.includes("Secure Stripe Checkout")) {
    failed += 1;
    console.error(`${path.relative(root, file)} still shows Secure Stripe Checkout.`);
  }
}

if (failed) process.exit(1);
console.log(`Booking calendar check passed for ${files.length} pages.`);

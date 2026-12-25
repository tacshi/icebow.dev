/**
 * Copies what the app's repository says into this one: what changed in each version, and the
 * privacy page. Run it after either changes: `npm run sync`, or with the path of a checkout.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const REPOSITORY = "https://github.com/tacshi/Icebow";
const checkout = process.argv[2] ?? "../Icebow";

const pages = [
  { from: "CHANGELOG.md", to: "changelog.md" },
  { from: "PRIVACY.md", to: "privacy.md" },
];
for (const { from, to } of pages) {
  const text = await readFile(join(checkout, from), "utf8");
  const body = text
    .replaceAll("\r\n", "\n")
    .replace(/^# .*\n+/, "")
    .replace(/\]\((?!https?:|#|mailto:)([^)]+)\)/g, `](${REPOSITORY}/blob/main/$1)`);
  await writeFile(join("src/content", to), body);
  console.log(`${from} → src/content/${to}`);
}

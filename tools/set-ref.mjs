// Usage: node tools/set-ref.mjs YOURREFCODE
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const ref = process.argv[2];
if (!ref || !/^[A-Za-z0-9_-]+$/.test(ref)) {
  console.error("give your referral code, letters/digits/-/_ only");
  process.exit(1);
}
const files = ["index.html", ...readdirSync("embed").map((f) => "embed/" + f)];
for (const f of files) {
  const text = readFileSync(f, "utf8");
  writeFileSync(f, text.replace(/data-ref="[^"]*"/g, `data-ref="${ref}"`));
  console.log("updated", f);
}

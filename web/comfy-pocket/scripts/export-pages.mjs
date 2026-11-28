import { cp, rm, mkdir } from "node:fs/promises";
import { homePages, helpPages } from "./pages.mjs";

const output = new URL("../out/", import.meta.url);
const target = new URL("../../../comfy-pocket/", import.meta.url);
await rm(new URL("_next/", target), { recursive: true, force: true });
await mkdir(new URL("ja/", target), { recursive: true });
for (const entry of [...homePages, ...helpPages, "_next"]) {
  await cp(new URL(entry, output), new URL(entry, target), { recursive: true });
}
console.log(
  "Exported both languages of the home, support and privacy pages to comfy-pocket/.",
);

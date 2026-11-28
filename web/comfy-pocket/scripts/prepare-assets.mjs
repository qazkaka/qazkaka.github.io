import { cp, rm } from "node:fs/promises";

const source = new URL("../../../comfy-pocket/images/", import.meta.url);
const target = new URL("../public/", import.meta.url);

// The help pages now come from App Router rather than public/.
for (const prefix of ["", "ja/"]) {
  for (const page of ["support.html", "PrivacyPolicy.html"]) {
    await rm(new URL(prefix + page, target), { force: true });
  }
}
await cp(source, new URL("images/", target), { recursive: true });

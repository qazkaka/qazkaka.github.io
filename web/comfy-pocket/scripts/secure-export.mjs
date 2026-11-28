import { createHash } from "node:crypto";
import { readFile, rm, writeFile } from "node:fs/promises";
import { homePages, helpPages } from "./pages.mjs";

for (const path of [...homePages, ...helpPages, "404.html"]) {
  const file = new URL(`../out/${path}`, import.meta.url);
  const isHelpPage = helpPages.includes(path);
  // Next exports these routes as directories. Serve them at the original
  // .html file URLs on GitHub Pages and in the production preview.
  const source = isHelpPage
    ? new URL(`../out/${path}/index.html`, import.meta.url)
    : file;
  const html = await readFile(source, "utf8");
  if (isHelpPage) await rm(file, { recursive: true });
  const hashes = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attrs]) => !/\bsrc=/.test(attrs))
    .map(
      ([, , content]) =>
        `'sha256-${createHash("sha256").update(content).digest("base64")}'`,
    );
  const policy = `default-src 'self'; script-src 'self' ${[...new Set(hashes)].join(" ")}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'`;
  await writeFile(
    file,
    html.replace(
      "<head>",
      `<head><meta http-equiv="Content-Security-Policy" content="${policy}">`,
    ),
  );
}
console.log(
  "Added hash-based Content Security Policies to the exported pages.",
);

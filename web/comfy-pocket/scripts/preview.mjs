import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname === "/comfy-pocket") {
      res.writeHead(308, { Location: "/comfy-pocket/" });
      res.end();
      return;
    }
    if (!url.pathname.startsWith("/comfy-pocket/"))
      throw new Error("not found");
    let path = resolve(
      root,
      "." + decodeURIComponent(url.pathname.slice("/comfy-pocket".length)),
    );
    if (path !== root && !path.startsWith(root + sep))
      throw new Error("not found");
    if ((await stat(path)).isDirectory()) path = resolve(path, "index.html");
    const data = await readFile(path);
    res.writeHead(200, {
      "Content-Type": types[extname(path)] || "application/octet-stream",
    });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}).listen(3011, "127.0.0.1", () =>
  console.log("Local: http://127.0.0.1:3011/comfy-pocket/"),
);

import { cp, mkdir } from "node:fs/promises";
const root = new URL("../../../", import.meta.url);
const output = new URL("../public/", import.meta.url);
await mkdir(output, { recursive: true });
await cp(
  new URL("../assets/", import.meta.url),
  new URL("homepage-assets/", output),
  {
    recursive: true,
  },
);
// Read existing artwork. Never write to either app directory.
for (const app of ["monoklog", "comfy-pocket"]) {
  await mkdir(new URL(`${app}/`, output), { recursive: true });
  await cp(new URL(`${app}/images/`, root), new URL(`${app}/images/`, output), {
    recursive: true,
  });
}

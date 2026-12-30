// Saves the fee order PDFs into public/docs/fees so the site serves them itself.
// Runs before "npm run dev" and "npm run build"; files already there are kept.
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const FILES = {
  "../fdp-brochure.pdf": "https://svcn.ac.in/wp-content/uploads/2024/10/FDP-from-sept30-to-oct5-Brochure.pdf",
  "btech-fee-go.pdf": "https://svcn.ac.in/wp-content/uploads/2024/08/GO-Ms-No.17.pdf",
  "diploma-fee-go.pdf": "https://www.svcn.ac.in/wp-content/uploads/2022/05/SBTET-FEE-GO-2018HE_RT138-2-1.pdf",
};

await mkdir("public/docs/fees", { recursive: true });
await mkdir("public/img/culturals", { recursive: true });
for (let n = 1; n <= 13; n += 1) FILES[`../../img/culturals/${n}.png`] = `https://svcn.ac.in/wp-content/uploads/2022/04/${n}.png`;
for (const [name, url] of Object.entries(FILES)) {
  const path = `public/docs/fees/${name}`;
  if (existsSync(path)) continue;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const data = Buffer.from(await res.arrayBuffer());
    if (!res.ok || !data.subarray(0, 5).toString("latin1").includes(name.endsWith(".png") ? "PNG" : "%PDF")) throw new Error("unexpected file type");
    await writeFile(path, data);
    console.log(`Saved ${path}`);
  } catch (error) {
    console.warn(`Could not download ${name} (${error.message}). Save it to ${path} by hand.`);
  }
}

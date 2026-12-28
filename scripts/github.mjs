import { writeFile, rename, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
const file = new URL("../src/content/github.json", import.meta.url);
const names = [
  "project-chronoair",
  "project-re-source",
  "project-supernintendo-style-game",
  "project-cv",
];
const old = await stat(file).catch(() => null);
if (
  process.argv.includes("--stale") &&
  old &&
  Date.now() - old.mtimeMs < 86400000
)
  process.exit(0);
async function github(path) {
  try {
    const response = await fetch("https://api.github.com/" + path, {
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return await response.json();
  } catch {
    /* Try the authenticated CLI when available. */
  }
  return JSON.parse(
    execFileSync("gh", ["api", path], {
      encoding: "utf8",
      maxBuffer: 5000000,
      timeout: 12000,
    }),
  );
}
try {
  const list = await github("users/HielSaraiva/repos?per_page=100&type=owner");
  const projects = await Promise.all(
    names.map(async (name) => {
      const repo = list.find((r) => r.name === name && !r.private);
      if (!repo) throw Error("Missing public project: " + name);
      const bytes = await github("repos/HielSaraiva/" + name + "/languages");
      const languages = Object.keys(bytes)
        .sort((a, b) => bytes[b] - bytes[a])
        .slice(0, 3);
      return { name, languages, pushed: repo.pushed_at, url: repo.html_url };
    }),
  );
  projects.sort((a, b) => b.pushed.localeCompare(a.pushed));
  await writeFile(
    new URL(file.href + ".tmp"),
    JSON.stringify(projects, null, 2) + "\n",
  );
  await rename(new URL(file.href + ".tmp"), file);
} catch (e) {
  if (!old || !process.argv.includes("--stale")) throw e;
  console.warn("GitHub unavailable. Reusing verified snapshot.");
}

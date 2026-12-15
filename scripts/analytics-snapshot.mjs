import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

// Search Console can lag by several days. Use the same complete range in GA4.
const dayMs = 86_400_000;
const now = Date.now();
const date = (daysAgo) => new Date(now - daysAgo * dayMs).toISOString().slice(0, 10);
const start = date(30);
const end = date(3);
const directory = join(homedir(), ".local", "share", "metals-calendar", "analytics", end);
process.umask(0o077);
mkdirSync(directory, { recursive: true, mode: 0o700 });

for (const report of ["search-console", "ga4"]) {
  const result = spawnSync(
    process.execPath,
    [`scripts/${report}-report.mjs`, "--start", start, "--end", end, "--output", join(directory, `${report}.md`)],
    { stdio: "inherit" },
  );
  if (result.error) console.error(result.error);
  if (result.status !== 0) process.exitCode = 1;
}

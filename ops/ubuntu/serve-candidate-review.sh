#!/usr/bin/env bash
set -euo pipefail

root="${METALS_CALENDAR_HOME:-$HOME/.local/share/metals-calendar}"
source_repo="${METALS_CALENDAR_REPO:-$root/control}"
repo="${GH_REPO:-ko-ya346/metal-live-schedule-japan}"
node_bin="${METALS_NODE_BIN:-$root/runtime/node-v24.21.0-linux-x64/bin}"

export PATH="$node_bin:$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin"

pr="$(curl --fail --silent --show-error --location --max-time 20 --header "Accept: application/vnd.github+json" --header "X-GitHub-Api-Version: 2022-11-28" --header "User-Agent: metals-calendar-candidate-review" "https://api.github.com/repos/$repo/pulls?state=open&base=main&sort=created&direction=desc&per_page=100" | node -e 'let response = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { response += chunk; });
process.stdin.on("end", () => {
  let pulls;
  try {
    pulls = JSON.parse(response);
  } catch {
    console.error("Could not parse the GitHub pull request response.");
    process.exitCode = 1;
    return;
  }
  if (!Array.isArray(pulls)) {
    console.error("GitHub returned an unexpected pull request response.");
    process.exitCode = 1;
    return;
  }
  const candidatePulls = pulls
    .filter((pull) => pull && pull.head && typeof pull.head.ref === "string" && pull.head.ref.startsWith("automated-candidates"))
    .sort((left, right) => Date.parse(left.created_at) - Date.parse(right.created_at));
  const latest = candidatePulls[candidatePulls.length - 1];
  if (latest) process.stdout.write(String(latest.number));
});')"

if [[ -n "$pr" ]]; then
  echo "Serving writable review environment for PR #$pr"
  cd "$source_repo"
  exec npm run candidates:review -- "$pr"
fi

echo "No open candidate PR; serving the installed data snapshot read-only."
cd "$source_repo"
npm ci --no-audit --no-fund
npm run build
exec npm run start -- --hostname 127.0.0.1 --port 3001


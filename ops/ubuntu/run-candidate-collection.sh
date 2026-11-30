#!/usr/bin/env bash
set -euo pipefail

root="${METALS_CALENDAR_HOME:-$HOME/.local/share/metals-calendar}"
source_repo="${METALS_CALENDAR_REPO:-$root/control}"
state_dir="$root/state"
runs_dir="$root/runs"
repo="${GH_REPO:-ko-ya346/metal-live-schedule-japan}"
node_bin="${METALS_NODE_BIN:-$root/runtime/node-v24.21.0-linux-x64/bin}"
model="${CANDIDATE_LLM_MODEL:-metals-review:8b}"
base_url="${CANDIDATE_LLM_BASE_URL:-http://127.0.0.1:11434/v1}"

export PATH="$node_bin:$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin"
mkdir -p "$state_dir" "$runs_dir"
exec 9>"$state_dir/candidate-collection.lock"
flock -n 9 || exit 0

pending_pr="$(gh pr list --repo "$repo" --state open --base main --limit 100 \
  --json number,headRefName,createdAt \
  --jq '[.[] | select(.headRefName | startswith("automated-candidates"))] | sort_by(.createdAt) | last | .number // empty')"
if [[ -n "$pending_pr" ]]; then
  echo "Candidate PR #$pending_pr is awaiting review; collection skipped."
  systemctl --user try-restart metals-candidate-review.service || true
  exit 0
fi

git -C "$source_repo" fetch origin main
stamp="$(TZ=Asia/Tokyo date +%Y%m%d-%H%M%S)"
artifact_dir="$state_dir/candidate-collection-$stamp"
mkdir -m 700 -p "$artifact_dir"
today="$(TZ=Asia/Tokyo date +%Y-%m-%d)"
branch="automated-candidates-ubuntu-$stamp"
worktree="$runs_dir/$branch"

cleanup() {
  if [[ -d "$worktree" ]]; then
    cp -f "$worktree/research-links.md" "$artifact_dir/" 2>/dev/null || true
    cp -f "$worktree/candidate-report.md" "$artifact_dir/" 2>/dev/null || true
    cp -f "$worktree/candidate-pr.md" "$artifact_dir/" 2>/dev/null || true
  fi
  git -C "$source_repo" worktree remove --force "$worktree" >/dev/null 2>&1 || true
  git -C "$source_repo" branch -D "$branch" >/dev/null 2>&1 || true
}
trap cleanup EXIT

git -C "$source_repo" worktree add -b "$branch" "$worktree" origin/main
cd "$worktree"
exec > >(tee -a "$artifact_dir/run.log") 2>&1
npm ci --no-audit --no-fund
npm run research:links > research-links.md

CANDIDATE_LLM_BASE_URL="$base_url" CANDIDATE_LLM_MODEL="$model" \
  npm run research:candidates -- \
  --input=research-links.md \
  --report=candidate-report.md \
  --write \
  --max-total-pages=32

if git diff --quiet -- src/data/candidate_events.ts src/data/events.ts; then
  echo "No new candidate events."
  exit 0
fi

npm run data:validate
npm run copy:check
npm run build

{
  echo "## What"
  echo
  echo "Ubuntuのopen-weightモデルが定期収集した候補と、自動採用条件を満たした公開イベントの提案です。公開サイトへの反映はこのPRを人間がマージした後です。"
  echo
  echo "## Open-weight output"
  echo
  cat candidate-report.md
  echo
  if grep -Fq "Codex確認要（日本国内公演か）" candidate-report.md; then
    echo "## Codex review requested"
    echo
    echo "開催地から日本公演かを機械判定できなかった候補があります。Codexが根拠ページを確認し、海外公演または根拠不足なら対象外、国内公演なら根拠をコメントしてください。Codex review は自動起動されないため、このラベルはレビュー待ちの目印です。"
    echo
  fi
  echo "## Human review"
  echo
  echo "### 人間が確認する内容"
  echo
  printf '%s\n' '- review_needed の候補: Ubuntuの /admin/candidates?queue=new&status=review_needed で採用・修正・対象外を判断してください。確認結果はこのPRへ自動保存されます。'
  printf '%s\n' '- 自動採用提案: Open-weight outputの採用件数と src/data/events.ts の差分を確認してください。根拠不足や誤りがあれば、PR上で修正してからマージしてください。'
  echo "- マージ後に公開サイトへ反映されます。"
  echo
  echo "## Validation"
  echo
  echo "- npm run data:validate"
  echo "- npm run copy:check"
  echo "- npm run build"
} > candidate-pr.md

required_review_copy=(
  "### 人間が確認する内容"
  "review_needed の候補"
  "/admin/candidates?queue=new&status=review_needed"
  "src/data/events.ts"
)
for required in "${required_review_copy[@]}"; do
  if ! grep -Fq -- "$required" candidate-pr.md; then
    echo "Candidate PR body is missing required human-review text." >&2
    exit 1
  fi
done

node ops/ubuntu/sanitize-github-mentions.mjs candidate-pr.md
node ops/ubuntu/check-github-mentions.mjs candidate-pr.md

git config user.name "metals-calendar-openweight"
git config user.email "metals-calendar-openweight@users.noreply.github.com"
git add src/data/candidate_events.ts src/data/events.ts
git commit -m "data: add open-weight candidate events"
git push -u origin "$branch"



pr_url="$(gh pr create --repo "$repo" --base main --head "$branch" \
  --title "候補イベントを追加する $today" --body-file candidate-pr.md)"
echo "$pr_url"

if grep -Fq "Codex確認要（日本国内公演か）" candidate-report.md; then
  codex_label="needs-codex-review"
  if ! gh label list --repo "$repo" --limit 100 --json name --jq '.[].name' | grep -Fxq "$codex_label"; then
    gh label create "$codex_label" --repo "$repo" --color "6f42c1" \
      --description "Codex must verify ambiguous Japan-event location evidence before human merge."
  fi
  gh pr edit "$pr_url" --repo "$repo" --add-label "$codex_label"
fi

systemctl --user restart metals-candidate-review.service


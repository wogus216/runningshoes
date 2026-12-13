#!/bin/bash
# launchd에서 매월 1일·15일 실행. 상태 확인만 할 때는 --dry-run.
# 생성과 pre-push 빌드를 같은 임시 worktree에서 실행한다.
# 로그: ~/Library/Logs/allrunabout-popular.log
set -euo pipefail

cd "$(dirname "$0")/.."
REPO="$PWD"
TARGET=src/lib/data/popular.ts
case "${1:-}" in
  ""|--dry-run) ;;
  *) echo "사용: bash scripts/popular-cron.sh [--dry-run]" >&2; exit 2 ;;
esac
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
log() { echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*"; }
log "── 인기 데이터 갱신 시작 ──"

name="popular-$(date +%Y%m%d-%H%M%S)-$$"
wt=""
cleanup() {
  local rc=$?
  cd "$REPO"
  if [ -n "$wt" ]; then
    scripts/wt.sh rm "$name" || log "⚠️ 임시 작업 폴더 확인 필요: $name"
  fi
  if [ "$rc" -ne 0 ]; then
    log "❌ 인기 데이터 갱신 실패 (exit=$rc)"
    if [ -z "${1:-}" ] && command -v osascript >/dev/null; then
      osascript -e 'display notification "인기 순위 갱신 로그를 확인하세요." with title "러닝화 운영 점검"' || true
    fi
  fi
  exit "$rc"
}
trap 'cleanup "${1:-}"' EXIT

wt="$(scripts/wt.sh new "$name")"
cd "$wt"
# 임시 브랜치는 원래 기준점에 남겨 실패·재시도 때 미병합 브랜치가 쌓이지 않게 한다.
git switch --quiet --detach
if [ ! -x .husky/_/pre-push ] || [ ! -s .husky/pre-push ] || [ "${HUSKY:-1}" = 0 ] ||
   [ "$(git config --get core.hooksPath)" != ".husky/_" ]; then
  log "❌ pre-push 빌드를 실행할 수 없습니다"
  exit 1
fi

for attempt in 1 2; do
  base="$(git rev-parse HEAD)"
  # GA 조회 실패 또는 최소 데이터 부족 시 이전 순위를 유지한다.
  output="$(git rev-parse --absolute-git-dir)/popular.ts"
  POPULAR_OUT="$output" npm run --silent popular
  [ -s "$output" ]
  if cmp -s "$TARGET" "$output"; then
    log "변화 없음 — 커밋 생략"
    exit 0
  fi
  if [ "${1:-}" = "--dry-run" ]; then
    log "[dry-run] 변경 감지 — 푸시 생략"
    git diff --no-index --stat "$TARGET" "$output" || [ "$?" = 1 ]
    exit 0
  fi
  window="$(sed -nE 's/^  windowDays: ([0-9]+),$/\1/p' "$output")"
  [[ "$window" =~ ^[0-9]+$ ]]
  cp "$output" "$TARGET"
  git add -- "$TARGET"
  git commit --quiet --only -m "chore(popular): 인기 데이터 자동 갱신 (최근 ${window}일 GA4 실측)" -- "$TARGET"
  commit="$(git rev-parse HEAD)"
  push_log="$(git rev-parse --absolute-git-dir)/popular-push.log"
  if LC_ALL=C git push --porcelain origin HEAD:refs/heads/main 2>&1 | tee "$push_log"; then
    git fetch -q origin main
    git merge-base --is-ancestor "$commit" origin/main
    log "✅ 푸시 완료 — ${commit:0:8} → origin/main"
    exit 0
  fi

  # 다른 세션이 먼저 반영한 경우에만 최신 데이터로 한 번 더 생성·빌드한다.
  if [ "$attempt" -ne 1 ] || ! grep -Eq 'cannot lock ref|non-fast-forward|fetch first' "$push_log"; then exit 1; fi
  git fetch -q origin main
  latest="$(git rev-parse origin/main)"
  if [ "$latest" = "$base" ] || ! git merge-base --is-ancestor "$base" "$latest"; then exit 1; fi
  log "원격 main 변경 — 최신 커밋에서 한 번 재시도"
  git switch --quiet --detach "$latest"
done

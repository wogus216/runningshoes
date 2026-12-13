import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

test('인기 순위는 main 경합 시 새 기준으로 재생성·재검증하고 실행자의 변경을 보존한다', t => {
  const dir = mkdtempSync(join(tmpdir(), 'popular-cron-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const repo = join(dir, 'repo');
  const bare = join(dir, 'upstream.git');
  const checked = join(dir, 'checked');
  const env = {
    ...process.env, HOME: dir, GIT_ALLOW_PROTOCOL: 'file', GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_AUTHOR_NAME: 'test', GIT_AUTHOR_EMAIL: 'test@example.com',
    GIT_COMMITTER_NAME: 'test', GIT_COMMITTER_EMAIL: 'test@example.com',
    HUSKY: '1', TEST_REMOTE: bare, TEST_BUILDS: checked,
  };
  const run = (cmd, ...args) => execFileSync(cmd, args, { cwd: repo, env, encoding: 'utf8', stdio: 'pipe' });
  const git = (...args) => run('git', ...args).trim();
  const write = (name, data) => writeFileSync(join(repo, name), data);
  for (const path of ['scripts', 'src/lib/data', '.husky']) mkdirSync(join(repo, path), { recursive: true });
  for (const file of ['wt.sh', 'popular-cron.sh']) cpSync(resolve('scripts', file), join(repo, 'scripts', file));
  const target = 'src/lib/data/popular.ts';
  write(target, 'old');
  write('.gitignore', '/node_modules\n/.worktrees/\n/.husky/_/\n');
  write('package.json', JSON.stringify({ scripts: { popular: 'node generate.cjs' } }));
  write('generate.cjs', `const fs = require('fs');
    fs.writeFileSync(process.env.POPULAR_OUT, '  windowDays: 28,\\n' + fs.readFileSync('catalog', 'utf8') + '\\n');`);
  // 첫 빌드가 끝나기 직전 별도 커밋이 원격 main에 들어오는 상황을 재현한다.
  write('.husky/pre-push', `tail -1 src/lib/data/popular.ts >> "$TEST_BUILDS"
    git --git-dir="$TEST_REMOTE" update-ref refs/heads/main refs/heads/competitor\n`);
  write('catalog', 'first');
  git('init', '-q', '-b', 'main');
  git('add', '.');
  git('commit', '-qm', 'base');
  git('switch', '-qc', 'competitor');
  write('catalog', 'second');
  git('commit', '-qam', 'concurrent update');
  git('switch', '-q', 'main');
  git('clone', '--bare', '-q', '.', bare);
  git('remote', 'add', 'origin', bare);
  symlinkSync(resolve('node_modules'), join(repo, 'node_modules'), 'dir');

  write('catalog', 'local change');
  git('add', 'catalog');
  const index = git('write-tree');
  const original = git('rev-parse', 'HEAD');
  run('bash', 'scripts/popular-cron.sh', '--dry-run');
  assert.equal(git('--git-dir=' + bare, 'rev-parse', 'main'), original);
  const log = run('bash', 'scripts/popular-cron.sh');
  assert.match(log, /한 번 재시도/);
  assert.deepEqual(readFileSync(checked, 'utf8').trim().split('\n'), ['first', 'second']);
  assert.equal(git('rev-parse', 'origin/main^'), git('rev-parse', 'competitor'));
  assert.equal(git('diff', '--name-only', 'competitor', 'origin/main'), target);
  assert.match(git('show', 'origin/main:' + target), /second$/);
  assert.equal(git('rev-parse', 'HEAD'), original);
  assert.equal(git('write-tree'), index);
  assert.equal(readFileSync(join(repo, 'catalog'), 'utf8'), 'local change');
  assert.equal(git('worktree', 'list').split('\n').length, 1);
  assert.equal(git('branch', '--list', 'wt/popular-*'), '');
});

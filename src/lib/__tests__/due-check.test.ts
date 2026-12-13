import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('세션 점검이 큰따옴표 대회도 읽고 연기·미확정·당일·기확인을 구분한다', () => {
  // 저장소 안에서 tsx를 해석하되 실제 Git 상태나 네트워크는 조회하지 않는다.
  const root = mkdtempSync(join(process.cwd(), '.due-test-'));
  try {
    for (const dir of ['scripts', '.omc', 'src/lib/data/marathon', 'src/lib/marathon']) {
      mkdirSync(join(root, dir), { recursive: true });
    }
    for (const file of ['scripts/due-check.mjs', 'src/lib/marathon/bands.ts']) {
      copyFileSync(file, join(root, file));
    }
    writeFileSync(join(root, '.omc/todo-estimates.md'), '| **2026-12-01** | `held-2026` | 공지 확인 |\n');
    writeFileSync(join(root, 'src/lib/data/marathon/index.ts'), `
      export const marathonEvents = [
        {"id":"held-2026","postponed":true,"date":"2026-11-01","status":"마감","lastVerified":"2026-12-02"},
        {id: "unknown-2026", scheduleUnverified: true, date: "2026-11-01", status: "마감"},
        {id: 'today-2026', date: '2026-12-03', status: '마감'},
        {id: "past-2026", date: "2026-12-02", status: "마감"},
        {id: "open-2027", date: "2027-01-01", status: "접수중", registrationEnd: "2026-12-02"},
      ];
    `);
    const output = execFileSync(process.execPath, [join(root, 'scripts/due-check.mjs'), '2026-12-03'], {
      cwd: root, encoding: 'utf8', env: { ...process.env, GIT_DIR: join(root, 'no-git') },
    });
    expect(output).toContain('처리됐을 수 있음 1건');
    expect(output).toContain('held-2026: 연기');
    expect(output).toContain('날짜 불일치 2건');
    expect(output).toContain('past-2026: 개최일');
    expect(output).toContain('open-2027: 접수 마감');
    expect(output).not.toMatch(/unknown-2026|today-2026|held-2026: 개최일/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

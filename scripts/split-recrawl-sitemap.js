#!/usr/bin/env node
/**
 * 구글이 다시 크롤하지 않는 페이지를 별도 사이트맵(out/sitemap-recrawl.xml)으로 옮긴다 — postbuild, next-sitemap 다음.
 *
 * 왜: 2026-07 Cloudflare 이전 때 전 페이지에 noindex 가 붙었던 사고(7/24 복구) 뒤로, 구글이 그때 본
 * noindex 를 기억한 채 80개 페이지를 석 달 넘게 다시 크롤하지 않는다(2026-12-12 URL 검사, 9/28 이후 재크롤 0).
 * lastmod 갱신·내부 링크·수동 색인 요청은 효과가 없었다. 처음 보는 사이트맵 파일은 구글이 따로 받아 가고,
 * GSC 에서 사이트맵별 색인 수를 따로 볼 수 있어 회복 여부를 이 묶음만 떼어 잴 수 있다.
 *
 * - lastmod 는 next-sitemap 이 매긴 값을 그대로 옮긴다. 일괄로 올리지 않는다(2026-09-04 lastmod 뭉침 사고).
 * - 대상은 scripts/recrawl-sitemap-paths.txt. 그 파일에 대상 사양과 되돌리는 법이 있다.
 * - 목록에 있는데 사이트맵에 없는 주소(그 사이 noindex·삭제)는 경고만 하고 빌드는 계속한다.
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'out');
const LIST = path.join(__dirname, 'recrawl-sitemap-paths.txt');
const NAME = 'sitemap-recrawl.xml';
const TAG = '[sitemap-recrawl]';

const targets = new Set(
  fs
    .readFileSync(LIST, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#')),
);
if (targets.size === 0) {
  console.log(`${TAG} 목록이 비어 있어 건너뜀`);
  process.exit(0);
}

const indexFile = path.join(OUT, 'sitemap.xml');
const index = fs.readFileSync(indexFile, 'utf8');
if (index.includes(`/${NAME}<`)) {
  console.log(`${TAG} 이미 분리돼 있음 — 건너뜀`);
  process.exit(0);
}

const pathOf = (loc) => new URL(loc).pathname.replace(/\/$/, '') || '/';
const children = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

let header = null;
let siteOrigin = null;
const moved = [];
const found = new Set();
for (const childUrl of children) {
  const file = path.join(OUT, new URL(childUrl).pathname);
  const xml = fs.readFileSync(file, 'utf8');
  header ??= xml.slice(0, xml.indexOf('<url>'));
  siteOrigin ??= new URL(childUrl).origin;
  const kept = xml.replace(/<url>[\s\S]*?<\/url>\n?/g, (block) => {
    const loc = /<loc>([^<]+)<\/loc>/.exec(block)?.[1];
    const p = loc && pathOf(loc);
    if (!p || !targets.has(p)) return block;
    found.add(p);
    moved.push(block.endsWith('\n') ? block : `${block}\n`);
    return '';
  });
  if (kept !== xml) fs.writeFileSync(file, kept);
}

const missing = [...targets].filter((p) => !found.has(p));
if (moved.length === 0) {
  console.warn(`${TAG} ⚠ 목록 ${targets.size}개 중 사이트맵에서 찾은 주소가 없어 분리하지 않음`);
  process.exit(0);
}

fs.writeFileSync(path.join(OUT, NAME), `${header}${moved.join('')}</urlset>`);
fs.writeFileSync(
  indexFile,
  index.replace('</sitemapindex>', `<sitemap><loc>${siteOrigin}/${NAME}</loc></sitemap>\n</sitemapindex>`),
);

console.log(`${TAG} 목록 ${targets.size}개 중 ${moved.length}개를 ${NAME} 로 옮김`);
if (missing.length > 0) {
  console.warn(`${TAG} ⚠ 목록에 있으나 사이트맵에 없음 ${missing.length}개(noindex·삭제 여부 확인): ${missing.slice(0, 10).join(', ')}`);
}

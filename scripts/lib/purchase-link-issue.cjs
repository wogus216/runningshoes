// GitHub Actions의 구매 링크 이슈 한 건을 유지한다. 판매처와 판정만 기록한다.
const { readFileSync } = require('node:fs');

const labels = {
  unavailable: '판매 중단·품절', missing: '404·410 응답', suspect: '품절 문구 감지',
  blocked: '접근 제한 · 재확인', retry: '요청 오류 · 재확인', unknown: '판정 보류', ok: '이상 징후 없음',
};
const priority = Object.keys(labels);
const marker = '<!-- purchase-links:v1:';
const end = '<!-- /purchase-links -->';
const key = x => JSON.stringify([x.slug, x.store]);
const title = '🔗 구매 링크 점검 필요';
const safe = s => s.replace(/[\r\n<>\x60|@]/g, ' ').slice(0, 120);

function collect(rows) {
  const result = new Map();
  for (const {slug,store,state} of rows) {
    if (!slug || !store || typeof slug !== 'string' || typeof store !== 'string' || !priority.includes(state)) {
      throw new Error('구매 링크 결과 형식 오류');
    }
    const row = {slug,store,state};
    const prior = result.get(key(row));
    // 한 모델·판매처에 링크가 여러 개면 하나라도 문제인 경우를 우선한다.
    if (!prior || priority.indexOf(state) < priority.indexOf(prior.state)) result.set(key(row),row);
  }
  return result;
}

function previous(body) {
  const i = body.indexOf(marker);
  if (i >= 0) {
    const j = body.indexOf(' -->',i);
    if (j < 0 || body.indexOf(end,j)<0) throw new Error('이슈 상태 기록 손상');
    return collect(JSON.parse(Buffer.from(body.slice(i+marker.length,j),'base64').toString('utf8')));
  }
  // 기존 자동 생성 이슈의 첫 번째 코드 블록만 읽는다. 아래 전체 로그와 요약의 이모지는 제외한다.
  const lines = (body.split('\x60\x60\x60')[1] || '').split('\n');
  const rows = [];
  for (const line of lines) {
    const m = line.match(/^(🔴|❌) ([\w-]+) \((.+)\) \[([^\]]+)\]/u);
    if (!m) continue;
    const [,icon,slug,store,reason] = m;
    const state = icon==='🔴' ? (reason.startsWith('품절:') ? 'suspect' : 'unavailable')
      : ['403','418','429'].includes(reason) ? 'blocked' : ['404','410'].includes(reason) ? 'missing' : 'retry';
    rows.push({slug,store,state});
  }
  if (body && !rows.length) throw new Error('이전 자동 이슈를 해석하지 못해 갱신을 중단합니다.');
  return collect(rows);
}

function compare(report,body='') {
  if (report.online!==true || !Array.isArray(report.checks) || !report.total || report.total!==report.checks.length) {
    throw new Error('오프라인·빈 결과·일부 검사로는 이슈를 갱신할 수 없습니다.');
  }
  const before = previous(body);
  const current = collect(report.checks);
  const active=[], added=[], changed=[], recovered=[], held=[];
  for (const [id,row] of current) {
    const old = before.get(id);
    if (row.state==='unknown') {
      if (old) held.push(old);
    } else if (row.state==='ok') {
      if (old) recovered.push(old);
    } else {
      active.push(row);
      if (!old) added.push(row);
      else if (row.state!==old.state) changed.push({...row,from:old.state});
    }
  }
  for (const [id,row] of before) if (!current.has(id)) held.push(row);
  const notify=added.length+changed.length+recovered.length>0;
  const summary='신규 '+added.length+'건 · 판정 변경 '+changed.length+'건 · 정상 응답 확인 '+recovered.length+'건 · 미확인 이월 '+held.length+'건';
  return {active,added,changed,recovered,held,notify,summary};
}

function render(diff, body, date, run) {
  const {active,added,changed,recovered,held,summary} = diff;
  const state=Buffer.from(JSON.stringify([...active,...held])).toString('base64');
  const lines=[marker+state+' -->','## 구매 링크 점검','',date+' KST · [실행 기록]('+run+')','',summary];
  const list=(name,rows)=>{
    if (!rows.length) return;
    lines.push('','### '+name+' ('+rows.length+'건)');
    for (const r of rows) lines.push('- '+safe(r.slug)+' · '+safe(r.store)+' · '+(r.from?labels[r.from]+' → ':'')+labels[r.state]);
  };
  list('새로 발견',added);
  list('판정 변경',changed);
  list('이상 징후 해소 · 이전 판정',recovered);
  const fresh = new Set([...added,...changed].map(key));
  list('계속 확인할 항목',active.filter(x=>!fresh.has(key(x))));
  list('확인 불가·목록 변경 · 이전 판정 유지',held);
  lines.push('','접근 제한과 요청 오류는 판매 상태를 확인할 수 없습니다. HTML 품절 문구는 옵션별 재고를 직접 확인하세요.',end);
  const block=lines.join('\n');
  const updated = body.includes(marker)
    ? body.slice(0,body.indexOf(marker))+block+body.slice(body.indexOf(end,body.indexOf(marker))+end.length)
    : block+(body?'\n\n<details><summary>전환 전 점검 기록</summary>\n\n'+body+'\n\n</details>':'');
  if (Buffer.byteLength(updated)>65000) throw new Error('이슈 크기 확인 필요. 기존 기록을 유지합니다.');
  return updated;
}

async function sync({github,context,core}, report=JSON.parse(readFileSync('link-check.json','utf8'))) {
  const repo=context.repo;
  const api=github.rest.issues;
  const issues=await github.paginate(api.listForRepo,{...repo,state:'open',labels:'link-check',sort:'created',direction:'desc',per_page:100});
  const bots=issues.filter(i=>!i.pull_request && i.user?.login==='github-actions[bot]' &&
    (i.title===title || /^🔗 구매 링크 점검 필요 \(\d{4}-\d\d-\d\d\)$/.test(i.title)));
  const issue=bots.find(i=>i.body?.includes(marker)) || bots[0];
  const body=issue?.body || '';
  const diff=compare(report,body);
  const run=context.serverUrl+'/'+repo.owner+'/'+repo.repo+'/actions/runs/'+context.runId;
  const date=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  let url=issue?.html_url;
  if (issue || diff.active.length) {
    const updated=render(diff,body,date,run);
    if (issue) {
      if (updated!==body) await api.update({...repo,issue_number:issue.number,body:updated});
    } else {
      url=(await api.create({...repo,title,body:updated,labels:['link-check']})).data.html_url;
    }
  }
  core.info(diff.summary);
  core.setOutput('notify',String(diff.notify));
  core.setOutput('summary',diff.summary);
  core.setOutput('url',url || run);
}
module.exports={compare,render,sync};

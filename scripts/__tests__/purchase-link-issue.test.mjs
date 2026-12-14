import { test } from 'node:test';
import assert from 'node:assert/strict';
import links from '../lib/purchase-link-issue.cjs';

const row = (state, slug='shoe',store='공식몰')=>({slug,store,state});
const batch = (...checks)=>({online:true,total:checks.length,checks});
const legacy = '## 구매 링크 점검 결과\n\n\x60\x60\x60\n❌ shoe (공식몰) [403]\n🔴 shoe (판매처 B) [품절: "품절"]\n  ❌ 에러: 1개\n\x60\x60\x60\n';
const issue = body=>({number:20,user:{login:'github-actions[bot]'},title:'🔗 구매 링크 점검 필요 (2026-12-01)',body,html_url:'https://example.org/20'});
const saved = (report,body='')=>links.render(links.compare(report,body),body,'2026-12-14','https://example.org/run');

test('기존 이슈의 요약·중복 출력을 무시하고 같은 판매처·판정이면 메일 생략',()=>{
  const report=batch(row('blocked'),row('suspect','shoe','판매처 B'));
  const result=links.compare(report,legacy);
  assert.equal(result.active.length,2);
  assert.equal(result.notify,false);
  const body=saved(report,legacy);
  assert.ok(body.includes(legacy));
  assert.equal(saved(report,body),body);
});

test('품절 의심과 접근 제한을 구분하고 정상 응답만 해소로 판정',()=>{
  const report=batch(row('suspect'),row('ok','shoe','판매처 B'),row('retry','other'));
  const delta=links.compare(report,legacy);
  assert.deepEqual([delta.changed[0].from,delta.changed[0].state],['blocked','suspect']);
  assert.deepEqual([delta.added.length,delta.recovered.length,delta.notify],[1,1,true]);
  assert.equal(links.compare(report,saved(report,legacy)).notify,false);
});

test('누락·미확인은 이월하고, 동일 모델·판매처의 복수 링크는 한 건으로 집계',()=>{
  const unknown=batch(row('unknown'),row('ok'));
  const wait=links.compare(unknown,legacy);
  assert.deepEqual([wait.notify,wait.recovered.length,wait.held.length],[false,0,2]);
  assert.equal(links.compare(batch(row('ok')),saved(unknown,legacy)).recovered.length,1);
  assert.equal(links.compare(batch(row('ok'),row('missing'),row('missing'))).added.length,1);
});

test('검사 실패·오프라인·불완전한 결과·손상된 이력으로 기존 이슈 갱신 방지',()=>{
  for (const data of [batch(),{...batch(row('ok')),online:false},{...batch(row('ok')),total:2},batch(row('unrecognized'))]) {
    assert.throws(()=>links.compare(data,legacy));
  }
  assert.throws(()=>links.compare(batch(row('ok')),'<!-- purchase-links:v1:broken -->'));
});

test('봇이 만든 기존 이슈만 갱신하며 정상 결과나 사람 이슈에는 새 글을 쓰지 않는다',async()=>{
  const calls=[],outputs={};
  const api={listForRepo:()=>{},update:async x=>calls.push(['update',x]),create:async x=>{
    calls.push(['create',x]);return {data:{html_url:'https://example.org/new'}};
  }};
  const human={...issue(legacy),number:21,user:{login:'owner'}};
  let issues=[human,issue(legacy)];
  const env={github:{rest:{issues:api},paginate:async()=>issues},
    context:{repo:{owner:'a',repo:'b'},serverUrl:'https://github.com',runId:'1'},
    core:{info(){},setOutput(k,v){outputs[k]=v;}}};
  await links.sync(env,batch(row('blocked')));
  assert.equal(calls[0][1].issue_number,20);
  assert.equal(outputs.notify,'false');
  issues=[human];
  await links.sync(env,batch(row('ok')));
  assert.equal(calls.length,1);
  await links.sync(env,batch(row('missing')));
  assert.equal(calls[1][0],'create');
  assert.equal(outputs.notify,'true');
  assert.ok(!calls[1][1].body.includes('naver.me'));
});

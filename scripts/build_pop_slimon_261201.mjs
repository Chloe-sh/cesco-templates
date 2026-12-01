// 제품 POP 신제품 테스트(트루살균 정수기 슬림온) 페이지를 만든다. 틀·CSS는 10/22 제품 POP 헤드라인 샘플과 같다.
// 10/28 회의 의견: 기존 공식 카피를 여러 안으로 늘리지 않고, 신제품을 넣었을 때 가이드 기준대로 나오는지만 확인한다.
// 입력: 세스코 POD 원천소스(트루살균 정수기 슬림온, 2026-09-18). 사용: node scripts/build_pop_slimon_261201.mjs
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const sample = fs.readFileSync(path.join(ROOT, 'reports/261022/제품POP_헤드라인·보조문장_샘플16종_261022.html'), 'utf8');
const css = sample.match(/<style>[\s\S]*?<\/style>/)[0];
const waterColor = (sample.match(/<div class="lock" style="color:(#[0-9A-Fa-f]{3,8})">CESCO Water/) || [, '#0072CE'])[1];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const FEATS = [
  ['출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어', '없음 · POD 강점 1 한 줄 제목'],
  ['출수 후 바로 코크 케어, 1시간마다 코크 살균(UV-C)', '주기·사양 · POD 강점 1 ①②'],
  ['3시간마다 유로 비움, 3일마다 전기분해 살균수로 유로 살균', '주기·사양 · POD 강점 1 ③④'],
  ['12개월마다 코크 교체, 분리형 코크', '주기·사양 · POD 강점 1 ⑤⑦'],
  ['12개월마다 파우셋(출수구) 교체, 슬림온에 새로 적용', '주기·사양 · POD 강점 1 ⑥'],
  ['1㎛ 미세플라스틱 입자 불검출 확인(세스코 이물분석센터)', '각주 필요 · POD 강점 1 ⑧ · 확인 필요'],
  ['가로 148 mm 초슬림, 살균온 대비 부피 약 30% 축소(부피 기준)', '주기·사양 · POD 강점 2'],
  ['빠르고 물 튐 없는 스트레이트 100℃ 고온수 출수', '주기·사양 · POD 강점 3'],
  ['4단계 온도(40·70·85·100℃)와 출수량(120·250·550·1,000 mL), 음성 안내, LED 버튼', '주기·사양 · POD 그 외 차별점'],
  ['방문관리 주기 4개월, 플러스알파케어(주변 표면살균 · 배수구 위생관리 · 해충 모니터링)', '없음 · POD 케어 서비스 · 방문 시 작업 항목 확인 필요'],
];
const OPTS = [
 {
  "base": true,
  "lab": "가이드 공식 카피 (p.14 통합 정수기)",
  "pre": "세스코 살균과학을 더해",
  "hl": "더욱 위생적인<br>안심 식수케어<br>세스코 정수기",
  "fn": "슬림온 전용 공식 카피는 없어 통합 정수기 카피를 기준선으로 둡니다."
 },
 {
  "lab": "1안",
  "meta": "특장점 1·6 · 수치 각주 예 · 확인 필요",
  "pre": "세스코 살균과학으로",
  "hl": "물 한 잔도 안심하게 드실 수 있도록<br>미세플라스틱부터 유로, 출수구까지<br>세스코가 엄격하게 관리합니다.",
  "fn": "¹⁾ 세스코 이물분석센터(KOLAS 인정 \"물 중 미세플라스틱 분석\" 공인시험기관), 트루살균 정수기 슬림온, 1㎛ 미세플라스틱 입자 불검출 확인 [시험 조건 확인 필요]. 사용 환경에 따라 결과가 달라질 수 있음 * 출수구부터 유로까지 자동 살균·케어"
 },
 {
  "lab": "2안",
  "meta": "특장점 1 · 수치 각주 아니오",
  "pre": "세스코 살균과학으로",
  "hl": "물 한 잔도 마음 놓고 드시도록<br>출수구부터 유로까지<br>세스코가 자동으로 살균합니다.",
  "fn": "* 출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어"
 },
 {
  "lab": "3안",
  "meta": "특장점 1 · 수치 각주 아니오",
  "pre": "세스코 살균과학으로",
  "hl": "매일 마시는 물이니까<br>출수구부터 유로까지<br>세스코가 자동으로 살균합니다.",
  "fn": "* 출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어"
 },
 {
  "lab": "4안",
  "meta": "특장점 1 · 수치 각주 아니오",
  "pre": "세스코 살균과학으로",
  "hl": "온 가족이 마시는 물이니까<br>출수구부터 유로까지<br>세스코가 자동으로 살균합니다.",
  "fn": "* 출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어"
 },
 {
  "lab": "5안",
  "meta": "특장점 1 · 수치 각주 아니오",
  "pre": "세스코 살균과학으로",
  "hl": "가족이 마시는 물 한 잔을 위해<br>출수구부터 유로까지<br>세스코가 자동으로 살균합니다.",
  "fn": "* 출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어"
 },
 {
  "lab": "6안",
  "meta": "특장점 1 · 수치 각주 아니오",
  "pre": "세스코 살균과학으로",
  "hl": "하루에도 몇 번씩 마시는 물,<br>출수구부터 유로까지<br>세스코가 자동으로 살균합니다.",
  "fn": "* 출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어"
 }
];
const CHECKS = [
 [
  "4단 공식 순서(로크업 → 수식구 → 헤드라인 → 각주)",
  "ok",
  "6안 모두 같은 순서"
 ],
 [
  "헤드라인 길이",
  "chk",
  "가이드는 2행 · 행당 13자 이내인데 6안 모두 3행이고 가장 긴 행이 16자. 75 × 66 mm 시안 확인 필요"
 ],
 [
  "제품명 · 여러 특장점 나열 없음",
  "chk",
  "제품명은 넣지 않음. 1안은 미세플라스틱과 살균 관리를 함께 말하고, 나머지는 특장점 하나만 씀"
 ],
 [
  "시제 · 어미",
  "ok",
  "현재형 높임말"
 ],
 [
  "금지 표현",
  "chk",
  "1안의 \"안심\"은 공통 브랜드 언어 원칙의 금지 표현"
 ],
 [
  "수치와 각주 짝",
  "chk",
  "1안의 미세플라스틱 불검출은 시험기관은 있으나 시험 조건이 POD에 없음"
 ],
 [
  "POD에 없는 내용을 지어내지 않음",
  "ok",
  "안마다 근거가 된 특장점 번호를 적음"
 ],
 [
  "가이드에 없는 값",
  "chk",
  "사이즈 · 부착 위치 · 컬러스킴은 통합 정수기 사양(75 × 66 mm, 제품 뒷면 정가운데, 블루)을 따름"
 ]
];

const opt = o => `<div class="opt${o.base ? ' base' : ''}"><div class="lab">${esc(o.lab)}${o.meta ? ` <span class="meta">${esc(o.meta)}</span>` : ''}</div><div class="lock" style="color:${waterColor}">CESCO Water</div><div class="pre">${esc(o.pre)}</div><div class="hl">${o.hl}</div><div class="fn">${esc(o.fn)}</div></div>`;

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>제품 POP 신제품 테스트 · 트루살균 정수기 슬림온</title>
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
${css}
<style>
table.chk{width:100%;border-collapse:collapse;font-size:13.5px;margin:6px 0 14px}
table.chk th,table.chk td{border-bottom:1px solid #e3e3e3;padding:7px 8px;text-align:left;vertical-align:top}
table.chk th{font-size:12.5px;color:#555;background:#f5f7fa}
table.chk .ok{color:#1b7f3b;font-weight:700;white-space:nowrap}
table.chk .chk{color:#b35c00;font-weight:700;white-space:nowrap}
</style>
</head>
<body>
<header><h1>제품 POP 신제품 테스트 — 트루살균 정수기 슬림온</h1><p>2026-12-01 · 시하 김선희 · 10/28 회의 의견에 따라, 가이드에 없는 신제품을 넣었을 때 제품 POP가 가이드 기준대로 나오는지 확인했습니다.</p><p>입력은 세스코에서 주신 POD 원천소스(2026-09-18) 한 건입니다. 틀은 표시홍보물 비주얼 가이드 v.4의 통합 정수기(p.14) 사양을 따랐습니다. 노란 칸은 기준 USP 제안값이고, 최종 선택은 담당자가 합니다.</p></header>
<main><section class="card" id="slimon"><h2><span class="num">01</span>트루살균 정수기 슬림온<small>CESCO Water · 블루 · 75 × 66 mm(통합 정수기 사양 준용)</small></h2>
<div class="grid"><div><h3>기준 USP(제안) 1번</h3><p class="usp-line">출수구부터 유로까지 물이 지나가는 곳을 자동 살균·케어</p><p class="why">POD에서 가장 중요한 강점으로 적어 주신 항목입니다. 제품명이나 여러 특장점을 늘어놓지 않고, 이 제품으로 지금 어떤 관리가 가동 중인지를 한 줄로 말할 수 있습니다. 수치 없이도 성립합니다.</p><h3>특장점 10 (POD 원천소스 기준)</h3><ol class="feats">${FEATS.map((f, i) => `<li${i === 0 ? ' class=usp' : ''}><b>${i + 1}</b>${esc(f[0])}<span class="meta"> ${esc(f[1])}</span></li>`).join('')}</ol></div>
<div><h3>헤드라인 6안</h3><div class="opts">${OPTS.map(opt).join('')}</div>
<h3>검수 결과</h3>
<table class="chk"><thead><tr><th>점검</th><th>결과</th><th>메모</th></tr></thead><tbody>
${CHECKS.map(c => `<tr><td>${esc(c[0])}</td><td class="${c[1]}">${c[1] === 'ok' ? '맞음' : '확인 필요'}</td><td>${esc(c[2])}</td></tr>`).join('\n')}
</tbody></table>
<p class="note">확인 필요: 1안의 1㎛ 불검출은 세스코 이물분석센터 자사 검증이고, POD에 KOTITI 시험은 20㎛ 기준이며 1㎛는 확인 필요로 적혀 있습니다. 미세플라스틱은 살균 관리 대상이 아니라 시험으로 확인한 항목이라, "관리합니다"와 함께 써도 되는지 확인이 필요합니다. POD에는 슬림온 물량의 90% 이상이 가정용으로 적혀 있어, 제품 POP를 제공하는 제품인지도 확인이 필요합니다.</p></div></div></section></main>
</body>
</html>`;
const out = path.join(ROOT, 'reports/261130/제품POP_신제품테스트_슬림온_261201.html');
fs.writeFileSync(out, html.replace(/\r?\n/g, '\r\n'));
console.log('생성:', out, html.length, 'chars', 'water', waterColor);

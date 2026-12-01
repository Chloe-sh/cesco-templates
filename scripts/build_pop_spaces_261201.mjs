// 공간별 공간 POP 헤드라인 초안(12/1판)을 만든다. 틀·CSS는 10/20 화장실 샘플과 같다.
// 헤드라인은 12/1 검토에서 고른 안이다. 원안의 관리 범위는 살리고, 그 앞에 그 공간을 쓰는 사람에게 건네는 한 줄을 더했다.
// 사용: node scripts/build_pop_spaces_261201.mjs
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const sample = fs.readFileSync(path.join(ROOT, 'reports/261020/제품POP_공간POP_샘플_화장실_블루제닉_에어퍼퓸100_261020.html'), 'utf8');
const css = sample.match(/<style>[\s\S]*?<\/style>/)[0];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const br = s => s.split('\n').map(esc).join('<br>');
const flat = s => s.replace(/\n/g, ' / ');

const META = {
  '화장실': { key: 'restroom', name: '사업장 화장실', where: '출입문 안쪽 또는 세면대 거울 옆(시선 높이)', line: 'Viruscare 마젠타 또는 Science, ON Life 블루', prod: '핸드제닉 손세정기 · 새니제닉 손소독기 · 프레쉬제닉 변기세정기 · 에어퍼퓸', orig: '이 화장실은 손 위생부터 변기, 공기까지 / 세스코 과학으로 관리합니다.' },
  '출입구': { key: 'lobby', name: '출입구 · 로비', where: '출입문 안쪽 벽면, 안내 데스크 옆', line: 'Science, ON Life 블루', prod: '블루쉴드 에어커튼 · 새니제닉 손소독기 · 트루살균 공기청정기 판테온', orig: '이 출입구는 외부 공기부터 손 소독까지 / 세스코 과학으로 관리합니다.' },
  '사무실': { key: 'office', name: '사무실 · 회의실', where: '출입문 안쪽 또는 정수기 옆 벽면', line: 'Science, ON Life 블루', prod: '트루살균 공기청정기 판테온(또는 듀얼케어) · 통합 정수기 · 에어퍼퓸', orig: '이 사무실은 실내 공기부터 식수까지 / 세스코 과학으로 관리합니다.' },
  '교실': { key: 'class', name: '어린이시설 교실', where: '교실 출입문 안쪽, 손세정기 위 벽면', line: 'Viruscare 마젠타', prod: 'UV파워공기살균기 · 핸드제닉 손세정기 · 새니제닉 손소독기 · 통합 정수기', orig: '이 교실은 공기 살균부터 손 위생까지 / 세스코 과학으로 관리합니다.' },
  '신생아실': { key: 'nursery', name: '산후조리원 신생아실', where: '신생아실 출입문 밖(보호자 시선 높이)', line: 'Viruscare 마젠타', prod: 'UV파워공기살균기 · 핸드제닉 손세정기 · 새니제닉 손소독기', orig: '이 신생아실은 공기 살균부터 손 소독까지 / 세스코 과학으로 관리합니다.' },
  '객실': { key: 'room', name: '산후조리원 · 숙박 객실', where: '객실 출입문 안쪽 또는 욕실 거울 옆', line: 'Bodycare 오렌지 또는 Science, ON Life 블루', prod: '유어핏 비데 · 통합 정수기 · 트루살균 공기청정기 판테온 · 에어퍼퓸', orig: '이 객실은 공기부터 물, 비데까지 / 세스코 과학으로 관리합니다.' },
  '주방': { key: 'kitchen', name: '음식점 주방 · 조리실', where: '조리실 입구 손세정기 위 벽면(직원 동선)', line: 'Science, ON Life 블루', prod: '핸드제닉 손세정기 · 핸드드라이어 · 통합 정수기', orig: '이 주방은 손 세정부터 건조까지 / 세스코 과학으로 관리합니다.' },
  '홀': { key: 'hall', name: '음식점 홀 · 객석', where: '출입문 안쪽 또는 카운터 옆(손님 시선 높이)', line: 'Science, ON Life 블루', prod: '트루살균 공기청정기 판테온 · 에어퍼퓸 · 통합 정수기', orig: '이 매장은 공기부터 향기, 식수까지 / 세스코 과학으로 관리합니다.' },
};
// 12/1 검토에서 고른 헤드라인 (공간 이름 → 헤드라인 배열, 줄바꿈은 \n)
const SELECTED = {
 "화장실": [
  "손 세정, 변기, 공기까지\n화장실 360˚ 입체살균\n가동 중입니다.",
  "가장 개인적인 공간, 화장실\n손과 변기 위생, 공기질을\n세스코가 함께 관리합니다.",
  "다음 분도 편히 쓰실 수 있도록\n손과 변기 위생, 공기질을\n세스코가 함께 관리합니다.",
  "우리 집 화장실처럼 쓰실 수 있도록\n손과 변기 위생, 공기질을\n세스코가 함께 관리합니다.",
  "하루에도 여러 번 들르는 곳,\n손과 변기 위생, 공기질을\n세스코가 함께 관리합니다.",
  "누구든 기분 좋게 쓰실 수 있도록\n손 위생부터 변기, 공기까지\n세스코 과학으로 관리합니다.",
  "나서는 길까지 상쾌하도록\n손 위생부터 변기, 공기까지\n세스코가 함께 관리합니다.",
  "화장실이 깨끗해야 마음이 놓이니까\n손 위생부터 변기, 공기까지\n세스코 과학으로 관리합니다."
 ],
 "출입구": [
  "드나드는 모든 분을 위해\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "하루에도 수없이 열리는 출입구,\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "찾아 주신 분들을 위해\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "들어서는 첫걸음이 편안하도록\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "어서 오세요, 이곳은\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "기분 좋게 들어오실 수 있도록\n외부 공기부터 손 소독까지\n세스코가 함께 관리합니다.",
  "이 문을 지나는 모든 분을 위해\n외부 공기부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "머무시는 내내 쾌적하도록\n들어오는 공기부터 손 소독까지\n세스코가 관리합니다."
 ],
 "사무실": [
  "가장 많은 시간을 보내는 사무실,\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "하루를 보내는 사무실,\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "일에만 집중하실 수 있도록\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "함께 일하는 모든 분을 위해\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "오래 머무는 공간일수록\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "오늘 하루도 쾌적하게 일하시도록\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다.",
  "매일 출근하는 곳이니까\n공기부터 마시는 물까지\n세스코가 꼼꼼하게 관리합니다.",
  "함께 일하는 동료들을 위해\n공기부터 마시는 물까지\n세스코 과학으로 관리합니다."
 ],
 "교실": [
  "아이들의 건강한 생활을 위해\n공기 살균부터, 손 위생까지\n세스코가 함께 관리합니다.",
  "아이들이 하루를 보내는 교실,\n공기 살균부터 손 위생까지\n세스코가 함께 관리합니다.",
  "아이들이 건강하게 자라도록\n공기 살균부터 손 위생까지\n세스코가 함께 관리합니다.",
  "선생님과 아이들이 쓰는 교실,\n공기 살균부터 손 위생까지\n세스코가 함께 관리합니다.",
  "아이들의 하루가 편안하도록\n공기 살균부터 손 위생까지\n세스코가 함께 관리합니다.",
  "우리 아이들이 지내는 교실,\n공기 살균부터 손 위생까지\n세스코가 함께 관리합니다.",
  "아이들이 마음 놓고 지내도록\n공기 살균부터 손 위생까지\n세스코 과학으로 관리합니다."
 ],
 "신생아실": [
  "아기가 머무는 동안\n공기는 24시간 살균,\n손 위생도 세스코가 관리합니다.",
  "갓 태어난 아기가 머무는 곳,\n공기 살균부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "세상에 처음 나온 아기를 위해\n공기 살균부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "아기가 잠든 밤에도\n공기 살균부터 손 소독까지\n세스코 과학으로 관리합니다.",
  "보호자가 곁에 없는 시간에도\n공기 살균부터 손 소독까지\n세스코 과학으로 관리합니다."
 ],
 "객실": [
  "편안하게 머무실 수 있도록\n이 객실은 공기부터 물, 비데까지\n세스코 과학으로 관리합니다.",
  "내 집처럼 쉬실 수 있도록\n공기부터 물, 비데까지\n세스코 과학으로 관리합니다.",
  "푹 쉬다 가실 수 있도록\n공기부터 물, 비데까지\n세스코 과학으로 관리합니다.",
  "편히 쉬었다 가실 수 있도록\n공기부터 물, 비데까지\n세스코 과학으로 관리합니다.",
  "머무시는 첫날부터 마지막 날까지\n공기부터 물, 비데까지\n세스코가 살피고 있습니다."
 ],
 "주방": [
  "음식 만들 때 제일 중요한 손 위생,\n손 세정부터 건조까지\n세스코 과학이 함께합니다.",
  "음식을 만드는 손이니까\n손 세정부터 건조까지\n세스코 과학으로 관리합니다.",
  "조리에만 집중하실 수 있도록\n손 세정부터 건조까지\n세스코 과학으로 관리합니다.",
  "음식은 손에서 시작되니까\n손 세정부터 건조까지\n세스코 과학으로 관리합니다.",
  "좋은 재료만큼 손이 중요하니까\n손 세정부터 건조까지\n세스코가 꼼꼼하게 관리합니다.",
  "깨끗한 손으로 조리하실 수 있도록\n손 세정부터 건조까지\n세스코가 함께 관리합니다."
 ],
 "홀": [
  "편안하게 식사하실 수 있도록\n공기부터 식수, 향기까지\n세스코 과학으로 깐깐하게 관리합니다.",
  "찾아 주신 손님을 위해\n공기부터 식수, 향기까지\n세스코 과학으로 깐깐하게 관리합니다.",
  "오래 머물고 싶은 자리가 되도록\n공기부터 식수, 향기까지\n세스코 과학으로 깐깐하게 관리합니다.",
  "기분 좋은 한끼를 즐기실 수 있도록\n공기부터 식수, 향기까지\n세스코 과학으로 깐깐하게 관리합니다.",
  "함께 오신 분들과 편히 드시도록\n공기부터 식수, 향기까지\n세스코 과학으로 관리합니다.",
  "오늘 이 자리에 앉으신 분을 위해\n공기부터 식수, 향기까지\n세스코가 꼼꼼하게 관리합니다."
 ]
};
const SPACES = Object.keys(META).map(k => ({ ...META[k], heads: SELECTED[k] || [] }));

const card = (s, h, i) => `
  <div class="popwrap">
    <div class="poplabel"><b>${i + 1}안</b></div>
    <div class="pop blue s85 cut">
      <div>
        <div class="lockup"><span class="brand"><span class="c">CESCO</span><span class="sub">Science, ON Life</span></span><span class="icon">C</span></div>
        <div class="sci">세스코 사이언스케어 서비스</div>
        <div class="head">${br(h)}</div>
      </div>
      <div class="note">* ${esc(s.prod)} 설치 공간</div>
      <span class="rule">85×56</span>
    </div>
  </div>`;

let sections = '';
SPACES.forEach((s, i) => {
  sections += `
<!-- ───────── ${i + 1} ───────── -->
<h2 id="${s.key}"><span class="num">${String(i + 1).padStart(2, '0')}</span>${esc(s.name)}</h2>
<p class="small">85 × 56 mm · ${esc(s.line)} · ${esc(s.where)}<br>설치 제품(각주 기준): ${esc(s.prod)}<br>기존 안: ${esc(s.orig)}</p>
<div class="board">${s.heads.map((h, j) => card(s, h, j)).join('')}</div>`;
});

const rows = SPACES.map(s => `<tr><td><a href="#${s.key}">${esc(s.name)}</a></td><td class="small">${esc(s.orig)}</td><td>${s.heads.map((h, j) => `<b>${j + 1}안</b> ${esc(flat(h))}`).join('<br>')}</td></tr>`).join('\n');
const total = SPACES.reduce((a, s) => a + s.heads.length, 0);

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>공간별 공간 POP 헤드라인 초안 · 8개 공간</title>
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
${css}
<style>.pop.s85 .head{font-size:13.5px;line-height:1.42}</style>
</head>
<body>
<div class="wrap">
<header class="top">
  <div class="kicker">세스코 제품 POP 가이드 v.4 준용 · 공간 부착용 POP</div>
  <h1>공간별 공간 POP 헤드라인 초안 — 8개 공간</h1>
  <div class="meta"><span><b>작성</b> 2026-12-01</span><span><b>템플릿</b> 마스터 d45 공간 부착용 POP · d95 제품 부착형</span><span><b>근거</b> 10/21 · 10/28 회의 의견 · 표시홍보물 비주얼 가이드 v.4(2026.06) · 공통 브랜드 언어 원칙 §8</span></div>
</header>

<p class="lead">공간 POP 헤드라인을 다시 썼습니다. 그 공간을 세스코가 여러 상품과 서비스로 함께 관리한다는 점은 기존 안 그대로 두고, 그 앞에 공간을 쓰는 분에게 건네는 한 줄을 더했습니다. 8개 공간에 ${total}개 안이고, 공간마다 하나를 고르시면 됩니다.</p>

<div class="box amber"><b>확인이 필요한 것</b> ① 헤드라인이 3행이라 85 × 56 mm에서 글자 크기가 충분한지 시안으로 확인이 필요합니다. ② 신생아실의 "24시간", "잠든 밤에도", "곁에 없는 시간에도"는 24시간 가동하는 기기가 설치된 공간에만 쓸 수 있습니다. ③ 화장실 1안의 "화장실 360˚ 입체살균"은 세스코 화장실 솔루션 이름을 쓴 것으로, POP에 써도 되는지와 현장 구성이 같은지 확인이 필요합니다. ④ 공간 POP 실물은 아직 미확인이라 사이즈는 가이드 v.4 값을 준용했습니다. ⑤ 각주의 설치 제품 구성은 공간별 대표 조합이며 계약 사업장마다 실제 설치 제품으로 바꿔 넣습니다. ⑥ 컬러스킴은 한 공간에 여러 라인 제품이 섞일 때 Science, ON Life 블루를 기본으로 두었습니다.</div>

<h2><span class="num">00</span>한눈에 보기</h2>
<table>
<thead><tr><th>공간</th><th>기존 안</th><th>새 헤드라인</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
${sections}

<h2><span class="num">09</span>검수</h2>
<table>
<thead><tr><th>점검</th><th>결과</th><th>메모</th></tr></thead>
<tbody>
<tr><td>공간 단위로 말하는가</td><td><span class="tag g">통과</span></td><td>모든 안이 그 공간에서 세스코가 함께 관리하는 대상을 둘 이상 말함</td></tr>
<tr><td>파는 말 · 연락처 · QR 없음</td><td><span class="tag g">통과</span></td><td>POP는 CTA가 없는 채널</td></tr>
<tr><td>해충 · 바이러스 위협 소재 없음</td><td><span class="tag g">통과</span></td><td></td></tr>
<tr><td>금지 표현 (§8 ⑭⑮)</td><td><span class="tag g">통과</span></td><td>안심 · 안전 · 완벽 · 친환경 · 무독성 없음</td></tr>
<tr><td>수치 · 각주</td><td><span class="tag a">확인</span></td><td>효능 수치는 없음. 신생아실의 "24시간"은 가동 시간이며 해당 기기가 있는 공간에만 사용</td></tr>
<tr><td>헤드라인 길이</td><td><span class="tag a">확인</span></td><td>대부분 3행, 한 행 공백 제외 16자 이내. 85 × 56 mm 시안 확인 필요</td></tr>
<tr><td>상품명 표기</td><td><span class="tag a">확인</span></td><td>블루제닉 신명칭 ↔ 제닉 시리즈 공식 카피 적용 여부</td></tr>
</tbody>
</table>

<h2><span class="num">10</span>결정 요청</h2>
<ul>
<li><b>헤드라인</b> 공간마다 하나를 골라 주시거나, 방향에 대한 의견을 주시면 반영합니다.</li>
<li><b>컬러스킴</b> 복합 공간은 Science, ON Life 블루로 통일할지, 주력 제품 라인(교실 · 신생아실은 Viruscare 마젠타)을 따를지.</li>
<li><b>사이즈</b> 공간 POP 전용 사이즈가 정해지면 템플릿에 고정합니다.</li>
</ul>
</div>
</body>
</html>`;
const out = path.join(ROOT, 'reports/261130/공간POP_공간별_카피초안_8공간_261201.html');
fs.writeFileSync(out, html.replace(/\r?\n/g, '\r\n'));
console.log('생성:', out, html.length, 'chars', total, '안');

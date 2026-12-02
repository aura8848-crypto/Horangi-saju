// 무등산호랭이 사주 엔진 — 십신·신강신약·용신·대운·2027 세운·월별 운세·삼재
// 브라우저와 서버(Node) 양쪽에서 씁니다. 풀이 문장은 모두 직접 쓴 창작 문장이에요.
(function (root) {
  var S = '甲乙丙丁戊己庚辛壬癸', SH = '갑을병정무기경신임계';
  var B = '子丑寅卯辰巳午未申酉戌亥', BH = '자축인묘진사오미신유술해';
  var EN = ['목(木)', '화(火)', '토(土)', '금(金)', '수(水)'];
  var BE = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];           // 지지 오행
  var BMAIN = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8];        // 지지 본기(대표 천간)
  var GOD = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  var GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  var HAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  var SAM = [[8, 0, 4], [11, 3, 7], [2, 6, 10], [5, 9, 1]];
  var WON = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 9, 9: 2, 3: 8, 8: 3, 4: 11, 11: 4, 5: 10, 10: 5 };
  var HYE = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]];
  var ANI = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  var TERMS = [[1, 6], [2, 4], [3, 6], [4, 5], [5, 6], [6, 6], [7, 7], [8, 8], [9, 8], [10, 8], [11, 7], [12, 7]];
  var md = function (a, n) { return ((a % n) + n) % n; };

  function group(day, stem) { return md(Math.floor(stem / 2) - Math.floor(day / 2), 5); }
  function god(day, stem) { return GOD[group(day, stem)][(day % 2) === (stem % 2) ? 0 : 1]; }
  function rel(a, b) {
    if (HAP[a] === b) return 'yukhap';
    if (a !== b && SAM.some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; })) return 'samhap';
    if ((a + 6) % 12 === b) return 'chung';
    if (WON[a] === b) return 'wonjin';
    if (HYE.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); })) return 'hyeong';
    if (a === b) return 'same';
    return 'none';
  }
  var REL_NAME = { yukhap: '육합', samhap: '삼합', chung: '충', wonjin: '원진', hyeong: '형', same: '같은 기운', none: '무난' };

  // ---------- 풀이 문장 ----------
  var STRENGTH = {
    strong: '자네 사주는 기운이 넉넉한 **신강(身強)** 사주일세. 스스로 밀고 나가는 힘이 세니, 그 힘을 일·돈·사람에게 쏟아야 운이 풀리네. 가만히 있으면 오히려 답답해지는 사주야.',
    weak: '자네 사주는 기운이 섬세한 **신약(身弱)** 사주일세. 혼자 다 짊어지기보다 사람과 배움의 도움을 받을 때 운이 크게 열리네. 좋은 사람을 곁에 두는 게 곧 재산이야.',
    mid: '자네 사주는 기운이 고르게 잡힌 **중화(中和)** 사주일세. 큰 기복 없이 꾸준히 가는 힘이 있구먼. 욕심만 다스리면 오래도록 탈이 없는 사주야.'
  };
  var GSTRONG = [
    '자존심과 독립심이 강하구먼. 남 밑에 있기보다 내 힘으로 일어서는 사람이지. 다만 고집 때문에 손해 보는 일은 없게 하게.',
    '말솜씨와 재주가 넘치는 사주일세. 표현하고 만들어 내는 일에서 빛나지. 말이 앞서지 않게만 조심하면 되네.',
    '돈 냄새를 잘 맡는 현실 감각이 있구먼. 일을 결과로 만드는 사람이지. 욕심이 지나치면 몸이 상하니 쉬어 가며 하게.',
    '책임감과 체면을 중히 여기는 사람이구먼. 조직에서 인정받는 기운이 강하지. 너무 참기만 하면 속병이 나니 털어놓고 살게.',
    '생각이 깊고 배움을 좋아하는 사주일세. 어른 복과 문서 복이 따르지. 생각만 하다 때를 놓치지 않게 하게.'
  ];
  var GZERO = [
    '사주에 비겁(나를 돕는 형제·동료의 기운)이 없으니 혼자 짐을 지기 쉽네. 믿을 동료 한 명을 꼭 곁에 두게.',
    '사주에 식상(표현·재주의 기운)이 없으니 속마음을 잘 안 드러내는구먼. 말로, 글로 표현할수록 운이 트이네.',
    '사주에 재성(재물의 기운)이 없으니 돈보다 명분을 따르는 편일세. 돈 관리는 꼼꼼한 사람이나 자동이체에 맡기게.',
    '사주에 관성(직장·명예의 기운)이 없으니 얽매이는 걸 싫어하는 자유로운 영혼이지. 스스로 규칙을 세우면 크게 되네.',
    '사주에 인성(배움·도움의 기운)이 없으니 몸으로 부딪혀 배우는 사람일세. 좋은 스승 한 분이 큰 힘이 되네.'
  ];
  var YONG = [
    { c: '초록·하늘색', d: '동쪽', n: '3·8', h: '아침 산책과 화분 키우기', f: '신맛(나물·과일)', j: '교육·출판·기획·식물' },
    { c: '빨강·주황·보라', d: '남쪽', n: '2·7', h: '햇볕 쬐기와 밝은 조명', f: '쓴맛(차·커피 한 잔)', j: '방송·강의·홍보·디자인' },
    { c: '노랑·베이지·갈색', d: '집 가까운 곳(중앙)', n: '5·10', h: '규칙적인 밥때와 흙 만지기', f: '단맛(고구마·꿀)', j: '부동산·중개·상담·요식' },
    { c: '흰색·금색·은색', d: '서쪽', n: '4·9', h: '정리정돈과 금속 장신구', f: '매운맛(생강·무)', j: '금융·기계·법·의료' },
    { c: '검정·남색', d: '북쪽', n: '1·6', h: '물가 산책과 물 넉넉히 마시기', f: '짠맛(해산물·김)', j: '유통·무역·여행·IT' }
  ];
  // 2027 정미년: 丁(천간)의 십신별 총운
  var SEUN = {
    '비견': '내년은 자네에게 **비견(比肩)**의 해일세. 어깨를 나란히 할 동료와 경쟁자가 함께 들어오지. 혼자보다 같이 할 때 판이 커지는 해야.',
    '겁재': '내년은 자네에게 **겁재(劫財)**의 해일세. 경쟁이 치열하고 돈이 빠져나가기 쉬운 기운이지만, 승부욕이 살아나 크게 도약할 수도 있네.',
    '식신': '내년은 자네에게 **식신(食神)**의 해일세. 먹을 복과 재주가 함께 들어오는 해지. 하고 싶은 일을 즐겁게 벌이면 그게 곧 돈이 되네.',
    '상관': '내년은 자네에게 **상관(傷官)**의 해일세. 말과 아이디어가 번뜩이는 해지. 틀을 깨는 시도가 빛나지만 윗사람과의 말다툼은 조심하게.',
    '편재': '내년은 자네에게 **편재(偏財)**의 해일세. 크게 움직이는 돈의 기운이지. 사업·부업·투자에 기회가 오지만 들어온 만큼 나가기도 쉽네.',
    '정재': '내년은 자네에게 **정재(正財)**의 해일세. 꾸준하고 확실한 돈의 기운이지. 차곡차곡 모으는 만큼 쌓이는 해야.',
    '편관': '내년은 자네에게 **편관(偏官)**의 해일세. 책임과 압박이 커지는 해지만, 견뎌 내면 한 단계 올라서는 기운이네.',
    '정관': '내년은 자네에게 **정관(正官)**의 해일세. 명예와 자리의 기운이지. 승진·발탁·좋은 인연이 들어오기 좋은 해야.',
    '편인': '내년은 자네에게 **편인(偏印)**의 해일세. 남다른 아이디어와 공부의 기운이지. 한 우물을 깊게 파면 나만의 무기가 생기네.',
    '정인': '내년은 자네에게 **정인(正印)**의 해일세. 도와주는 사람과 문서의 기운이지. 계약·자격·공부에 힘을 실어 보게.'
  };
  // 영역별(그룹 × 재물/일/인연/건강)
  var AREA = [
    ['돈이 들어오는 만큼 함께 쓰는 사람도 늘어나네. 동업·보증·돈 빌려주는 일은 꼭 한 번 더 생각하게.',
     '혼자보다 팀으로 움직일 때 성과가 나는 해일세. 다만 공을 나눌 때는 처음부터 분명히 정해 두게.',
     '친구 같은 편한 인연이 들어오는 해일세. 자존심 싸움만 줄이면 관계가 단단해지네.',
     '무리해서 버티는 습관을 조심하게. 근육·관절을 아끼고 충분히 쉬어야 하네.'],
    ['재주가 곧 돈이 되는 해일세. 부업·콘텐츠·먹거리처럼 내 손으로 만드는 일에서 수입이 늘어나네.',
     '기획·발표·창작에서 이름을 알리기 좋은 해일세. 윗사람 앞에서는 말을 한 박자 쉬어 가게.',
     '표현을 잘할수록 사람이 모여드는 해일세. 마음에 드는 사람이 있으면 먼저 말을 걸어 보게.',
     '먹는 즐거움이 커지는 만큼 위장과 체중을 챙기게. 말을 많이 하니 목도 아끼고.'],
    ['돈의 흐름이 활발한 해일세. 들어오는 길을 넓히되, 새는 구멍(카드·충동구매)도 함께 막아야 하네.',
     '결과와 숫자로 인정받는 해일세. 성과가 눈에 보이니 협상할 때 자신 있게 요구하게.',
     '현실적인 인연이 들어오는 해일세. 남자에게는 이성 인연이, 여자에게는 든든한 지원군이 오기 쉽네.',
     '일욕심에 몸이 상하기 쉬운 해일세. 과로와 늦은 끼니를 조심하게.'],
    ['돈보다 자리와 이름이 먼저 오는 해일세. 자리가 오르면 돈은 따라오니 조급해하지 말게.',
     '책임 있는 자리를 맡기 좋은 해일세. 승진·발탁·자격 시험에 힘을 실어 보게.',
     '진지한 인연과 약속의 기운이 있네. 여자에게는 좋은 남자 인연이, 남자에게는 든든한 자리 운이 오기 쉽지.',
     '스트레스가 몸으로 오기 쉬운 해일세. 두통·어깨 결림을 가볍게 넘기지 말고 쉬어 가게.'],
    ['큰돈보다 문서와 계약에서 이득이 나는 해일세. 부동산·자격·계약서는 꼼꼼히 챙기게.',
     '배움과 준비가 빛나는 해일세. 공부·자격증·새 기술에 쓴 시간이 내년 이후의 무기가 되네.',
     '어른이나 소개로 좋은 인연이 오는 해일세. 받는 만큼 고마움을 표현하게.',
     '생각이 많아 잠이 줄기 쉬운 해일세. 잠자는 시간만큼은 꼭 지키게.']
  ];
  var DAEUN = [
    '지금 10년은 **내 힘으로 판을 키우는 시기**일세. 독립·창업의 기운이 강하지만, 동업과 보증은 신중히 하게.',
    '지금 10년은 **재능을 꺼내 세상에 보여 주는 시기**일세. 강의·콘텐츠·창작처럼 내 것을 만드는 일이 결실을 맺지.',
    '지금 10년은 **돈과 결과를 거두는 시기**일세. 벌어들이는 만큼 지키는 법도 익혀야 오래 가네.',
    '지금 10년은 **이름과 자리가 올라가는 시기**일세. 책임이 무거워지지만 그만큼 인정도 따르지.',
    '지금 10년은 **배움과 문서가 받쳐 주는 시기**일세. 공부·자격·계약이 자네를 든든하게 받쳐 주네.'
  ];
  var MONTH_GOOD = [
    '뜻 맞는 사람과 손잡으면 힘이 나는 달.', '재주를 보여 주기 좋은 달. 기획·발표에 힘을 싣게.',
    '돈이 들어오는 달. 판매·거래에 힘을 실어 보게.', '인정받고 자리가 오르는 달.', '도움과 문서 운이 좋은 달. 계약에 좋네.'
  ];
  var MONTH_BAD = [
    '경쟁과 지출이 늘기 쉬운 달. 지갑을 단단히 닫게.', '말실수를 조심할 달. 한 박자 쉬고 말하게.',
    '돈이 새기 쉬운 달. 충동구매는 금물일세.', '압박과 책임이 무거운 달. 쉬어 가며 하게.', '생각이 많아지는 달. 결정은 미뤄도 괜찮네.'
  ];
  var REL_MONTH = { yukhap: ' 좋은 인연·귀인이 붙는 기운이 있네.', samhap: ' 사람들과 힘을 합치면 일이 커지네.', chung: ' 이사·이직 같은 큰 변동은 신중하게.', wonjin: ' 괜한 서운함이 생기기 쉬우니 말을 아끼게.', hyeong: ' 서류와 약속을 꼼꼼히 챙기게.', same: '', none: '' };

  // ---------- 계산 ----------
  // P: [연간,연지,월간,월지,일간,일지,시간,시지] (시 모르면 -1), g: 'M'|'F', bd: {y,m,d}
  function analyze(P, g, bd) {
    var dS = P[4], dB = P[5];
    var pos = [[P[0], 1], [P[2], 1], [P[6], 1]], bpos = [[P[1], 1], [P[3], 3], [P[5], 1.5], [P[7], 1]];
    var w = [0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0], el = [0, 0, 0, 0, 0];
    pos.forEach(function (x) { if (x[0] < 0) return; var gr = group(dS, x[0]); w[gr] += x[1]; cnt[gr]++; });
    bpos.forEach(function (x) { if (x[0] < 0) return; var gr = group(dS, BMAIN[x[0]]); w[gr] += x[1]; cnt[gr]++; });
    [P[0], P[2], P[4], P[6]].forEach(function (s) { if (s >= 0) el[Math.floor(s / 2)]++; });
    [P[1], P[3], P[5], P[7]].forEach(function (b) { if (b >= 0) el[BE[b]]++; });
    var tot = w.reduce(function (a, b) { return a + b; }, 0), help = (w[0] + w[4]) / tot;
    var strength = help >= 0.55 ? 'strong' : help <= 0.42 ? 'weak' : 'mid';
    var de = Math.floor(dS / 2), elOf = function (gr) { return (de + gr) % 5; };
    var pickLow = function (gs) { return gs.slice().sort(function (a, b) { return el[elOf(a)] - el[elOf(b)]; })[0]; };
    var pickHigh = function (gs) { return gs.slice().sort(function (a, b) { return el[elOf(b)] - el[elOf(a)]; })[0]; };
    var yongG, giG;
    if (strength === 'strong') { yongG = pickLow([1, 2, 3]); giG = pickHigh([0, 4]); }
    else if (strength === 'weak') { yongG = pickLow([4, 0]); giG = pickHigh([1, 2, 3]); }
    else { var lo = el.indexOf(Math.min.apply(null, el)); yongG = md(lo - de, 5); var hi = el.indexOf(Math.max.apply(null, el)); giG = md(hi - de, 5); }
    var yong = elOf(yongG), gi = elOf(giG);
    if (gi === yong) gi = (yong + 2) % 5;
    var strongG = cnt.indexOf(Math.max.apply(null, cnt));
    var zeroG = []; cnt.forEach(function (c, i) { if (c === 0) zeroG.push(i); });

    // 대운
    var dae = null;
    if (g && bd) {
      var fwd = ((P[0] % 2 === 0) && g === 'M') || ((P[0] % 2 === 1) && g === 'F');
      var t0 = Date.UTC(bd.y, bd.m - 1, bd.d), best = null;
      for (var yy = bd.y - 1; yy <= bd.y + 1; yy++) TERMS.forEach(function (t) {
        var tt = Date.UTC(yy, t[0] - 1, t[1]), diff = (tt - t0) / 864e5;
        if (fwd ? diff > 0 : diff <= 0) { var a = Math.abs(diff); if (best === null || a < best) best = a; }
      });
      var start = Math.max(1, Math.min(10, Math.round(best / 3)));
      var m60 = 0; for (var i = 0; i < 60; i++) if (i % 10 === P[2] && i % 12 === P[3]) m60 = i;
      var list = [];
      for (var k = 1; k <= 9; k++) { var idx = md(m60 + (fwd ? k : -k), 60); list.push({ age: start + (k - 1) * 10, s: idx % 10, b: idx % 12 }); }
      var age = 2027 - bd.y, cur = null;
      list.forEach(function (x) { if (age >= x.age) cur = x; });
      dae = { forward: fwd, start: start, list: list, cur: cur, age: age };
    }

    // 2027 세운 丁未
    var sG = god(dS, 3), sGr = group(dS, 3), uRel = rel(dB, 7);
    var score = 62;
    if (Math.floor(3 / 2) === yong) score += 14; if (Math.floor(3 / 2) === gi) score -= 10;
    if (BE[7] === yong) score += 9; if (BE[7] === gi) score -= 7;
    score += { yukhap: 9, samhap: 6, chung: -10, wonjin: -6, hyeong: -4, same: 2, none: 3 }[uRel];
    if (dae && dae.cur) { if (Math.floor(dae.cur.s / 2) === yong) score += 4; if (Math.floor(dae.cur.s / 2) === gi) score -= 3; }
    score = Math.max(58, Math.min(96, score));
    var good = score >= 70;

    // 월별 (2027 寅월 ~ 2028 丑월)
    var MS = [[8, 2], [9, 3], [0, 4], [1, 5], [2, 6], [3, 7], [4, 8], [5, 9], [6, 10], [7, 11], [8, 0], [9, 1]];
    var ML = ['2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월', '2028년 1월'];
    var months = MS.map(function (x, i) {
      var r = rel(dB, x[1]), sc = 55, se = Math.floor(x[0] / 2), be = BE[x[1]];
      if (se === yong) sc += 14; if (se === gi) sc -= 11; if (be === yong) sc += 9; if (be === gi) sc -= 7;
      sc += { yukhap: 10, samhap: 6, chung: -12, wonjin: -6, hyeong: -5, same: 1, none: 2 }[r];
      var gr = group(dS, x[0]), ok = sc >= 58;
      return { label: ML[i], gz: S[x[0]] + B[x[1]], hg: SH[x[0]] + BH[x[1]], god: god(dS, x[0]), score: sc,
        star: Math.max(1, Math.min(5, Math.round((sc - 30) / 10))), text: (ok ? MONTH_GOOD : MONTH_BAD)[gr] + REL_MONTH[r] };
    });
    var ranked = months.slice().sort(function (a, b) { return b.score - a.score; });

    // 삼재 (2027 未년: 亥卯未 띠의 날삼재)
    var yb = P[1], samjae = (yb === 11 || yb === 3 || yb === 7);

    return {
      day: { s: dS, b: dB, name: SH[dS] + '(' + S[dS] + ')' },
      strength: strength, strengthText: STRENGTH[strength], help: Math.round(help * 100),
      groupCnt: cnt, groupNames: GROUP, strongG: strongG, strongText: GSTRONG[strongG],
      zeroG: zeroG, zeroText: zeroG.length ? GZERO[zeroG[0]] : '',
      el: el, yong: yong, yongName: EN[yong], yongTip: YONG[yong], gi: gi, giName: EN[gi],
      seun: { god: sG, group: sGr, rel: uRel, relName: REL_NAME[uRel], score: score, good: good, text: SEUN[sG] },
      dae: dae && { forward: dae.forward, start: dae.start, age: dae.age,
        cur: dae.cur && { age: dae.cur.age, gz: S[dae.cur.s] + B[dae.cur.b], hg: SH[dae.cur.s] + BH[dae.cur.b], god: god(dS, dae.cur.s), text: DAEUN[group(dS, dae.cur.s)] + REL_MONTH[rel(dB, dae.cur.b)] },
        list: dae.list.map(function (x) { return { age: x.age, hg: SH[x.s] + BH[x.b], god: god(dS, x.s) }; }) },
      months: months, best: ranked.slice(0, 2).map(function (m) { return m.label; }), worst: ranked[ranked.length - 1].label,
      samjae: samjae, ani: ANI[yb]
    };
  }

  // 유료 상세풀이 (도사 말투)
  function detail(P, g, bd) {
    var a = analyze(P, g, bd), gr = a.seun.group, tone = a.seun.good
      ? ' 이 기운이 자네에게 약이 되니, 망설이지 말고 움직이게.'
      : ' 다만 이 기운이 자네에게는 조금 버거울 수 있으니, 무리하지 말고 한 걸음씩 가게.';
    var y = a.yongTip;
    return {
      money: AREA[gr][0] + tone,
      work: AREA[gr][1],
      love: AREA[gr][2],
      health: AREA[gr][3] + ' 특히 ' + a.giName + ' 기운이 넘치지 않게 조심하게.',
      dae: a.dae && a.dae.cur
        ? (a.dae.cur.age + '세부터 10년, 자네는 **' + a.dae.cur.hg + '(' + a.dae.cur.god + ') 대운**을 지나고 있네. ' + a.dae.cur.text)
        : '자네는 아직 첫 대운이 오기 전이라, 타고난 사주의 기운대로 흘러가는 때일세.',
      months: a.months,
      tip: '자네에게 약이 되는 기운은 **' + a.yongName + '**일세. 행운의 색은 ' + y.c + ', 방향은 ' + y.d + ', 숫자는 ' + y.n + '. 습관으로는 ' + y.h + '가 좋고, ' + y.f + ' 음식이 기운을 보태네. 일로는 ' + y.j + ' 쪽과 인연이 깊지.',
      samjae: a.samjae ? '2027년은 ' + a.ani + '띠에게 **날삼재(나가는 삼재)**일세. 삼재의 마지막 해라 정리하고 마무리하는 데 힘을 쓰면 오히려 복이 되네.' : ''
    };
  }

  var API = { analyze: analyze, detail: detail, god: god, rel: rel };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.SAJU = API;
})(typeof window !== 'undefined' ? window : this);

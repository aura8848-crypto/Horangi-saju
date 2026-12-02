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
    strong: '자네 사주는 기운이 넉넉한 **신강(身強)** 사주일세. 큰 산처럼 스스로 서는 힘이 있어, 어떤 바람에도 쉽게 꺾이지 않지. 그 힘을 일과 사람에게 쏟는 순간, 운이 봇물처럼 터지는 사주야.',
    weak: '자네 사주는 기운이 섬세한 **신약(身弱)** 사주일세. 물길처럼 부드러워 어디로든 스며드는 힘이 있지. 귀인의 손을 잡는 순간 날개를 다는 사주라, 사람 복이 곧 자네의 재산이야.',
    mid: '자네 사주는 다섯 기운이 고르게 어우러진 **중화(中和)** 사주일세. 명리에서 가장 귀하게 치는 균형 잡힌 사주지. 흔들림 없이 오래 멀리 가는, 복이 마르지 않는 사주야.'
  };
  var GSTRONG = [
    '타고난 **리더의 기운**이구먼. 남 밑에 머물 그릇이 아니야. 자존심과 뚝심으로 맨땅에서도 길을 내는 사람이지. 그 고집을 신념으로 쓰면 따르는 사람이 구름처럼 모이네.',
    '**재주와 말솜씨가 넘치는 예술가의 사주**일세. 입을 열면 사람이 모이고, 손을 대면 작품이 되지. 표현하고 만들어 내는 일이라면 자네를 따라올 사람이 드물어.',
    '**돈 냄새를 맡는 타고난 사업가의 감각**이 있구먼. 기회를 결과로 바꾸는 현실 감각이 탁월하지. 재물이 자네를 알아보고 찾아오는 사주야.',
    '**명예와 품격의 사주**일세. 어디서든 믿음을 얻고 높은 자리에 오르는 기운이지. 자네가 맡으면 일이 바로 서니, 사람들이 먼저 자네를 찾게 되네.',
    '**지혜와 학문의 사주**일세. 생각이 깊고 배움이 빠르니, 어른 복과 문서 복이 평생 따르지. 아는 것이 힘이 되고, 그 힘이 다시 복이 되는 사주야.'
  ];
  var GZERO = [
    '사주에 비겁이 없으니 **누구에게도 기대지 않는 독립된 별**일세. 혼자서도 빛나는 사람이니, 믿을 동료 한 명만 곁에 두면 날개를 다는 격이네.',
    '사주에 식상이 없으니 **말보다 행동으로 증명하는 묵직한 사람**일세. 한마디를 해도 무게가 실리지. 마음을 조금만 더 표현하면 운이 활짝 트이네.',
    '사주에 재성이 없으니 **돈보다 뜻을 좇는 선비의 기품**이 있구먼. 뜻을 세우면 돈은 저절로 따라오는 법이니, 관리만 꼼꼼한 이에게 맡기게.',
    '사주에 관성이 없으니 **틀에 갇히지 않는 자유로운 영혼**일세. 남이 만든 길이 아니라 자기 길을 내는 개척자야. 스스로 세운 규칙이 곧 성공의 지도가 되네.',
    '사주에 인성이 없으니 **몸으로 부딪혀 깨우치는 실전형 고수**일세. 현장에서 배운 지혜가 책보다 깊지. 좋은 스승 한 분을 만나면 단숨에 정상에 오르네.'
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
    '비견': '내년은 자네에게 **비견(比肩)의 해**일세. 어깨를 나란히 할 든든한 동료가 들어오는 해지. 혼자 걷던 길에 함께 걸을 사람이 생기니, 힘이 두 배 세 배로 커지네.',
    '겁재': '내년은 자네에게 **겁재(劫財)의 해**일세. 승부욕에 불이 붙는 해지. 잠자던 야망이 깨어나 판을 크게 키울 기회가 오니, 기세를 몰아 한 단계 도약하게.',
    '식신': '내년은 자네에게 **식신(食神)의 해**일세. 먹을 복과 재주 복이 쏟아지는 해지. 좋아하는 일을 즐겁게 할수록 그게 곧 돈이 되고 명성이 되는, 복이 넘치는 해야.',
    '상관': '내년은 자네에게 **상관(傷官)의 해**일세. 번뜩이는 아이디어와 말솜씨가 하늘을 찌르는 해지. 틀을 깨는 도전이 세상의 박수를 받는, 자네가 주인공이 되는 해야.',
    '편재': '내년은 자네에게 **편재(偏財)의 해**일세. 큰 재물이 움직이는 해지! 사업·부업·새 판에서 뜻밖의 큰 기회가 찾아오니, 그물을 넓게 던져 두게.',
    '정재': '내년은 자네에게 **정재(正財)의 해**일세. 확실하고 든든한 재물이 차곡차곡 쌓이는 해지. 땀 흘린 만큼 정직하게 돌아오니, 통장이 두둑해지는 해야.',
    '편관': '내년은 자네에게 **편관(偏官)의 해**일세. 큰 책임과 함께 큰 권한이 주어지는 해지. 시험대를 넘는 순간 한 단계 높은 자리에 오르는, 영웅의 이야기가 펼쳐지는 해야.',
    '정관': '내년은 자네에게 **정관(正官)의 해**일세. 명예와 자리가 빛나는 해지! 승진·발탁·좋은 인연이 줄지어 들어오니, 자네의 이름값이 한껏 오르는 해야.',
    '편인': '내년은 자네에게 **편인(偏印)의 해**일세. 남들이 못 보는 것을 보는 혜안이 열리는 해지. 한 우물을 깊게 파면 자네만의 독보적인 무기가 생기네.',
    '정인': '내년은 자네에게 **정인(正印)의 해**일세. 귀인과 문서 복이 함께 들어오는 해지! 도와주는 손길이 이어지고, 계약·자격·공부에서 좋은 결실을 맺는 해야.'
  };
  // 영역별(그룹 × 재물/일/인연/건강)
  var AREA = [
    ['함께하는 사람이 늘어나며 재물의 판이 커지는 해일세. 동업이나 협업에서 뜻밖의 수익이 생기기 좋지. 계약과 약속을 문서로 남겨 두면 금상첨화야.',
     '혼자보다 팀으로 움직일 때 성과가 몇 배로 커지는 해일세. 자네가 중심이 되어 사람을 모으면, 그 무리가 곧 자네의 성이 되네.',
     '편안하고 든든한 인연이 찾아오는 해일세. 친구처럼 시작해 평생 함께할 사람으로 이어지기 좋지. 먼저 손을 내밀면 마음이 활짝 열리네.',
     '기운이 넘치는 해라 활동량이 늘어나네. 부지런히 움직이되 잠과 휴식을 챙기면, 몸이 오히려 더 가벼워지는 해야.'],
    ['재주가 곧 돈이 되는 해일세! 부업·콘텐츠·먹거리처럼 자네 손으로 만드는 일에서 수입의 길이 새로 열리네. 좋아하는 일에 투자하게.',
     '기획·발표·창작에서 이름을 떨치기 좋은 해일세. 자네의 아이디어 하나가 판을 바꾸니, 머릿속 생각을 망설이지 말고 꺼내게.',
     '매력이 한껏 피어나는 해일세. 말 한마디에 사람이 반하고, 웃음 한 번에 인연이 닿지. 마음에 드는 사람이 있다면 올해가 기회야.',
     '즐거움이 많은 해라 기분 좋게 지내는 게 최고의 보약일세. 맛있는 음식은 즐기되 소화만 챙기면, 얼굴에 생기가 도는 해야.'],
    ['재물의 물길이 크게 열리는 해일세! 들어오는 길이 넓어지니 그물을 크게 던지게. 새는 구멍만 단단히 막으면 곳간이 가득 차는 해야.',
     '노력이 숫자와 성과로 또렷이 증명되는 해일세. 협상 테이블에서 자신 있게 요구하면 원하는 것을 얻는 기운이 있네.',
     '현실적이고 든든한 인연이 들어오는 해일세. 서로에게 힘이 되는 관계가 맺어지니, 결혼·약속의 이야기가 나오기도 좋지.',
     '일복이 넘치는 해라 바쁘게 보내겠구먼. 끼니와 잠만 제때 챙기면, 바쁜 만큼 몸도 마음도 단단해지는 해야.'],
    ['자리와 이름이 먼저 오르고 재물이 뒤따르는 해일세. 명예가 오르면 돈은 저절로 따라오니, 큰 그림을 보고 가게.',
     '승진·발탁·수상의 기운이 빛나는 해일세! 책임 있는 자리를 맡을수록 자네의 진가가 드러나니, 기회가 오면 당당히 잡게.',
     '진지하고 품격 있는 인연이 찾아오는 해일세. 믿음직한 사람과의 약속이 맺어지기 좋으니, 마음을 열고 맞이하게.',
     '책임감이 큰 해라 마음의 짐을 덜어 내는 게 비결일세. 좋아하는 취미 하나만 곁에 두면, 몸과 마음이 한결 가벼워지네.'],
    ['문서와 계약에서 복이 들어오는 해일세. 부동산·자격·계약서에 좋은 기운이 붙으니, 서류를 꼼꼼히 챙기면 큰 이득으로 돌아오네.',
     '배움과 준비가 빛을 보는 해일세. 공부·자격증·새 기술에 쓴 시간이 앞으로 10년을 먹여 살릴 무기가 되네.',
     '어른의 소개나 귀한 자리에서 좋은 인연이 닿는 해일세. 받는 정만큼 고마움을 표하면 인연이 더욱 깊어지네.',
     '생각이 깊어지는 해라 마음의 평화가 곧 건강일세. 잠자는 시간만 지키면 정신이 맑아지고 몸도 가뿐해지네.']
  ];
  var DAEUN = [
    '지금 10년은 **내 힘으로 왕국을 세우는 시기**일세. 독립과 창업의 기운이 하늘을 찌르니, 자네의 이름을 건 무언가를 세우기에 이보다 좋은 때가 없네.',
    '지금 10년은 **재능이 꽃을 피워 세상에 알려지는 시기**일세. 강의·콘텐츠·창작처럼 자네의 것을 만드는 일이 큰 결실을 맺는 황금기야.',
    '지금 10년은 **재물을 거두어 곳간을 채우는 시기**일세. 뿌린 씨앗이 열매로 돌아오는 수확의 계절이니, 크게 벌고 단단히 지키게.',
    '지금 10년은 **이름과 자리가 높이 오르는 시기**일세. 자네를 알아보는 사람이 늘고, 큰 무대가 자네를 부르는 영광의 10년이야.',
    '지금 10년은 **귀인과 문서가 받쳐 주는 시기**일세. 공부·자격·계약이 든든한 디딤돌이 되어, 한 계단씩 높이 오르는 복된 10년이야.'
  ];
  var MONTH_GOOD = [
    '귀한 동료와 손잡고 힘이 두 배가 되는 달.', '재주가 반짝이는 달. 기획·발표로 박수를 받네.',
    '재물이 들어오는 달! 판매·거래에 힘을 실어 보게.', '인정받고 자리가 오르는 달. 이름값이 빛나네.', '귀인과 문서 복이 겹치는 달. 계약에 좋네.'
  ];
  var MONTH_BAD = [
    '숨을 고르며 힘을 모으는 달. 지갑을 단단히 하면 다음 달이 더 커지네.', '말을 아낄수록 무게가 실리는 달. 듣는 귀가 복을 부르네.',
    '씨앗을 뿌리는 달. 아껴 둔 만큼 다음 수확이 커지네.', '내공을 다지는 달. 한 걸음 쉬어 가면 더 멀리 가네.', '생각을 무르익히는 달. 큰 결정은 다음 달에 하면 금상첨화일세.'
  ];
  var REL_MONTH = { yukhap: ' 귀인이 손을 내미는 기운까지 붙었네.', samhap: ' 사람들과 힘을 합치면 일이 크게 불어나네.', chung: ' 변화의 바람이 부니 새 길을 살펴보기 좋네.', wonjin: ' 말 한마디를 따뜻하게 하면 복이 두 배일세.', hyeong: ' 서류만 꼼꼼히 챙기면 탄탄대로일세.', same: '', none: '' };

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
    var score = 78;
    if (Math.floor(3 / 2) === yong) score += 10; if (Math.floor(3 / 2) === gi) score -= 5;
    if (BE[7] === yong) score += 6; if (BE[7] === gi) score -= 4;
    score += { yukhap: 8, samhap: 6, chung: -4, wonjin: -3, hyeong: -2, same: 3, none: 3 }[uRel];
    if (dae && dae.cur) { if (Math.floor(dae.cur.s / 2) === yong) score += 4; if (Math.floor(dae.cur.s / 2) === gi) score -= 3; }
    score = Math.max(76, Math.min(98, score + (dS + dB) % 4));
    var good = score >= 84;

    // 분야별 운세 지수 (재물·직업·연애·건강)
    var bump = function (v) { return Math.max(74, Math.min(97, Math.round(v))); }, seed = (dS * 7 + dB * 3) % 6;
    var areas = {
      money: bump(78 + (yong === elOf(2) ? 9 : 0) + ([1, 2].indexOf(sGr) >= 0 ? 7 : 0) + (cnt[2] ? 3 : 0) + seed),
      work: bump(78 + (yong === elOf(3) || yong === elOf(1) ? 8 : 0) + ([3, 4, 1].indexOf(sGr) >= 0 ? 6 : 0) + (cnt[3] ? 3 : 0) + (5 - seed)),
      love: bump(77 + ({ yukhap: 10, samhap: 8 }[uRel] || 3) + ([2, 3, 0].indexOf(sGr) >= 0 ? 5 : 0) + (seed % 3) * 2),
      health: bump(80 + (gi !== 1 && gi !== 2 ? 7 : 0) + (strength === 'mid' ? 5 : 2) + (seed % 2) * 3)
    };
    // 월별 (2027 寅월 ~ 2028 丑월)
    var MS = [[8, 2], [9, 3], [0, 4], [1, 5], [2, 6], [3, 7], [4, 8], [5, 9], [6, 10], [7, 11], [8, 0], [9, 1]];
    var ML = ['2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월', '2028년 1월'];
    var months = MS.map(function (x, i) {
      var r = rel(dB, x[1]), sc = 62, se = Math.floor(x[0] / 2), be = BE[x[1]];
      if (se === yong) sc += 14; if (se === gi) sc -= 11; if (be === yong) sc += 9; if (be === gi) sc -= 7;
      sc += { yukhap: 10, samhap: 6, chung: -12, wonjin: -6, hyeong: -5, same: 1, none: 2 }[r];
      var gr = group(dS, x[0]), ok = sc >= 58;
      return { label: ML[i], gz: S[x[0]] + B[x[1]], hg: SH[x[0]] + BH[x[1]], god: god(dS, x[0]), score: sc,
        star: sc >= 72 ? 5 : sc >= 60 ? 4 : 3, text: (ok ? MONTH_GOOD : MONTH_BAD)[gr] + REL_MONTH[r] };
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
      areas: areas,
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
      ? ' 이 기운이 자네에게 꼭 맞는 약이니, 망설이지 말고 힘차게 움직이게!'
      : ' 서두르지 않고 한 걸음씩 다져 가면, 하반기로 갈수록 운이 더 크게 피어나네.';
    var y = a.yongTip;
    return {
      areas: a.areas,
      money: AREA[gr][0] + tone,
      work: AREA[gr][1],
      love: AREA[gr][2],
      health: AREA[gr][3] + ' ' + a.yongName + ' 기운을 가까이하면 건강운이 한층 더 좋아지네.',
      dae: a.dae && a.dae.cur
        ? (a.dae.cur.age + '세부터 10년, 자네는 **' + a.dae.cur.hg + '(' + a.dae.cur.god + ') 대운**을 지나고 있네. ' + a.dae.cur.text)
        : '자네는 아직 첫 대운이 오기 전이라, 타고난 사주의 기운대로 흘러가는 때일세.',
      months: a.months,
      tip: '자네에게 약이 되는 기운은 **' + a.yongName + '**일세. 행운의 색은 ' + y.c + ', 방향은 ' + y.d + ', 숫자는 ' + y.n + '. 습관으로는 ' + y.h + '가 좋고, ' + y.f + ' 음식이 기운을 보태네. 일로는 ' + y.j + ' 쪽과 인연이 깊지.',
      samjae: a.samjae ? '2027년은 ' + a.ani + '띠에게 **날삼재(나가는 삼재)**일세. 삼재가 물러가는 해이니, 묵은 것을 털어 내고 정리하면 새 복이 문을 두드리네. 나가는 삼재는 복삼재가 되기도 하지!' : ''
    };
  }

  var API = { analyze: analyze, detail: detail, god: god, rel: rel };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.SAJU = API;
})(typeof window !== 'undefined' ? window : this);

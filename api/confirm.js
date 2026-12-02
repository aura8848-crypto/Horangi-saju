// Vercel 서버 함수: 토스페이먼츠 결제 승인 → 성공하면 상세풀이를 돌려줌
// 시크릿 키는 Vercel 환경변수 TOSS_SECRET_KEY 에만 넣습니다 (코드에 절대 넣지 마세요)
const DETAIL = require('../lib/fortune.js');
const SAJU = require('../lib/engine.js');
const GUNGHAP = require('../lib/gunghap.js');
const PRICE = { saju: 1000, gh: 1000 };

async function toss(path, method, body) {
  const auth = Buffer.from(process.env.TOSS_SECRET_KEY + ':').toString('base64');
  const r = await fetch('https://api.tosspayments.com/v1/payments' + path, {
    method,
    headers: { Authorization: 'Basic ' + auth, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  return { ok: r.ok, status: r.status, data: await r.json() };
}

// 기둥 8칸 검사: [연간,연지,월간,월지,일간,일지,시간,시지], 시는 -1 허용
function pillars(v) {
  const a = String(v || '').split(',').map(Number);
  if (a.length !== 8) return null;
  for (let i = 0; i < 8; i++) {
    const max = i % 2 ? 11 : 9, okNeg = i >= 6 && a[i] === -1;
    if (!Number.isInteger(a[i]) || (!okNeg && (a[i] < 0 || a[i] > max))) return null;
  }
  return a;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ message: 'POST만 가능해요' });
  if (!process.env.TOSS_SECRET_KEY) return res.status(500).json({ message: '결제 설정이 아직 안 되어 있어요' });

  const { paymentKey, orderId, amount, product = 'saju', stem, a, b, type, p, g } = req.body || {};
  const bd = String((req.body || {}).b || '').split(',').map(Number);
  const price = PRICE[product];
  if (!price || !paymentKey || !orderId || Number(amount) !== price) {
    return res.status(400).json({ message: '잘못된 결제 정보예요' });
  }

  let make;
  if (product === 'saju') {
    const s = Number(stem);
    if (!Number.isInteger(s) || s < 0 || s > 9) return res.status(400).json({ message: '잘못된 사주 정보예요' });
    const P = pillars(p);
    make = (P && (g === 'M' || g === 'F') && bd.length === 3 && bd.every(Number.isInteger))
      ? () => SAJU.detail(P, g, { y: bd[0], m: bd[1], d: bd[2] })
      : () => DETAIL[s];
  } else {
    const A = pillars(a), B = pillars(b);
    if (!A || !B || !['lover', 'couple', 'biz'].includes(type)) return res.status(400).json({ message: '잘못된 궁합 정보예요' });
    make = () => GUNGHAP(A, B, type);
  }

  let r = await toss('/confirm', 'POST', { paymentKey, orderId, amount: price });

  // 새로고침 등으로 이미 승인된 결제면, 결제 상태를 조회해서 확인
  if (!r.ok && r.data && r.data.code === 'ALREADY_PROCESSED_PAYMENT') {
    r = await toss('/' + encodeURIComponent(paymentKey), 'GET');
    if (r.ok && (r.data.status !== 'DONE' || r.data.totalAmount !== price || r.data.orderId !== orderId)) {
      return res.status(400).json({ message: '결제 확인에 실패했어요' });
    }
  }
  if (!r.ok) return res.status(r.status).json({ message: (r.data && r.data.message) || '결제 승인에 실패했어요' });

  res.status(200).json({ ok: true, product, detail: make(), receipt: r.data.receipt ? r.data.receipt.url : null });
};

// 결제 요청: 주문번호를 만들고 페이앱 결제창 주소(payurl)를 돌려줘요.
const crypto = require('crypto');
const store = require('./_lib/store');
const cors = require('./_lib/cors');
const PRICE = 1000;
const NAMES = { saju: '2027 신년운세 상세풀이', lover: '연인 궁합 상세풀이', couple: '부부 궁합 상세풀이', biz: '사업파트너 궁합 상세풀이' };

module.exports = async (req, res) => {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const phone = String(b.phone || '').replace(/\D/g, '');
    if (!/^01[016789]\d{7,8}$/.test(phone)) return res.status(400).json({ error: '휴대폰 번호를 확인해 주세요' });
    const kind = NAMES[b.kind] ? b.kind : 'saju';
    if (!process.env.PAYAPP_USERID) return res.status(500).json({ error: '결제 설정(PAYAPP_USERID)이 아직 안 됐어요' });

    const order = 'HR' + Date.now().toString(36) + crypto.randomBytes(5).toString('hex');
    const host = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
    const form = new URLSearchParams({
      cmd: 'payrequest',
      userid: process.env.PAYAPP_USERID,
      goodname: NAMES[kind],
      price: String(PRICE),
      recvphone: phone,
      smsuse: 'n',
      feedbackurl: `${host}/api/payapp-feedback`,
      returnurl: `${host}/api/return?order=${order}`,
      var1: order,
      var2: kind,
      checkretry: 'y',
    });
    const r = await fetch('https://api.payapp.kr/oapi/v2', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8' }, body: form.toString() });
    const out = Object.fromEntries(new URLSearchParams(await r.text()));
    if (out.state !== '1' || !out.payurl) return res.status(502).json({ error: out.errorMessage || '결제창을 만들지 못했어요' });

    await store.set(`order:${order}`, { status: 'pending', kind, mul_no: out.mul_no, at: Date.now() });
    res.status(200).json({ order, payurl: out.payurl });
  } catch (e) {
    res.status(500).json({ error: e.message || '오류가 났어요' });
  }
};

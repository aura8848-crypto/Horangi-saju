// 페이앱 결제통보(feedbackurl): 진짜 페이앱이 보낸 '결제완료'만 기록해요.
const store = require('./_lib/store');
const PRICE = 1000;

function parse(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  return Object.fromEntries(new URLSearchParams(String(req.body || '')));
}

module.exports = async (req, res) => {
  try {
    const d = parse(req);
    const ok = d.userid === process.env.PAYAPP_USERID &&
      d.linkkey === process.env.PAYAPP_LINKKEY &&
      d.linkval === process.env.PAYAPP_LINKVAL;
    if (!ok) return res.status(403).send('FAIL');

    const order = String(d.var1 || '');
    if (!/^HR[a-z0-9]+$/.test(order)) return res.status(200).send('SUCCESS');
    const prev = (await store.get(`order:${order}`)) || {};
    const st = String(d.pay_state);
    if (st === '4' && Number(d.price) === PRICE) {
      if (prev.status !== 'paid') { const day = store.kst(); await store.incr(`st:${day}:paid`); await store.incr(`st:${day}:won`, PRICE); await store.incr(`st:${day}:paid_${prev.kind || d.var2 || 'saju'}`); }
      await store.set(`order:${order}`, { ...prev, status: 'paid', mul_no: d.mul_no, pay_type: d.pay_type, paid_at: Date.now() });
    } else if (['8', '32', '9', '64', '70', '71'].includes(st)) {
      await store.set(`order:${order}`, { ...prev, status: 'canceled', mul_no: d.mul_no, at: Date.now() });
    }
    res.status(200).send('SUCCESS');
  } catch (e) {
    res.status(500).send('FAIL');
  }
};

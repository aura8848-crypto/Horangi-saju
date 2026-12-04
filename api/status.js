// 사이트가 "이 주문 결제됐어요?" 하고 묻는 곳
const store = require('./_lib/store');
const cors = require('./_lib/cors');
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const order = String((req.query && req.query.order) || '');
  if (!/^HR[a-z0-9]+$/.test(order)) return res.status(400).json({ paid: false });
  try {
    const o = await store.get(`order:${order}`);
    res.status(200).json({ paid: !!o && o.status === 'paid', status: o ? o.status : 'none' });
  } catch (e) {
    res.status(500).json({ paid: false, error: e.message });
  }
};

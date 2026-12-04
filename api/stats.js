// 영감님용 통계: 최근 날짜별 단계 숫자 (STATS_KEY를 정해 두면 그 키가 있어야 열려요)
const store = require('./_lib/store');
const EV = ['visit', 'start', 'mode_today', 'today_done', 'mode_saju', 'free_done', 'mode_lover', 'mode_couple', 'mode_biz', 'pay_click', 'paid', 'won', 'reveal', 'share_card', 'share_link'];
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.STATS_KEY;
  if (key && (req.query && req.query.k) !== key) return res.status(401).json({ error: '통계 키가 필요해요' });
  const n = Math.min(60, Math.max(1, Number((req.query && req.query.days) || 14)));
  try {
    const days = [];
    for (let i = 0; i < n; i++) days.push(new Date(Date.now() + 9 * 3600e3 - i * 864e5).toISOString().slice(0, 10));
    const keys = []; days.forEach(d => EV.forEach(e => keys.push(`st:${d}:${e}`)));
    const vals = await store.cmd('MGET', ...keys);
    const rows = days.map((d, i) => { const r = { day: d }; EV.forEach((e, j) => { r[e] = Number(vals[i * EV.length + j] || 0); }); return r; });
    res.status(200).json({ events: EV, rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
};

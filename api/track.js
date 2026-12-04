// 단계별 방문 통계: 개인정보 없이 '오늘 몇 번'만 셉니다.
const store = require('./_lib/store');
const OK = new Set(['visit', 'start', 'mode_today', 'mode_saju', 'mode_lover', 'mode_couple', 'mode_biz', 'today_done', 'free_done', 'pay_click', 'reveal', 'share_card', 'share_link']);
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  const e = String((req.query && req.query.e) || '');
  if (!OK.has(e)) return res.status(204).end();
  try { await store.incr(`st:${store.kst()}:${e}`); } catch (err) {}
  res.status(204).end();
};

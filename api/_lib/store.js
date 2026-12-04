// Upstash Redis(REST) — Vercel Storage에서 연결하면 환경변수가 자동으로 들어와요.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function cmd(...args) {
  if (!URL_ || !TOKEN) throw new Error('저장소(Upstash Redis)가 연결되지 않았어요');
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
const WEEK = 60 * 60 * 24 * 14;
module.exports = {
  set: (k, v) => cmd('SET', k, JSON.stringify(v), 'EX', WEEK),
  get: async (k) => { const v = await cmd('GET', k); return v ? JSON.parse(v) : null; },
};

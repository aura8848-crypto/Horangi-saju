// Upstash Redis(REST) — Vercel Storage에서 연결하면 환경변수가 자동으로 들어와요.
// 접두어(KV_, STORAGE_ 등)가 무엇이든 *_REST_API_URL / *_REST_API_TOKEN 을 찾아 써요.
function pick(suffixes) {
  for (const s of suffixes) if (process.env[s]) return process.env[s];
  const k = Object.keys(process.env).find(n => suffixes.some(s => n.endsWith('_' + s) || n === s) && !/READ_ONLY/.test(n));
  return k ? process.env[k] : undefined;
}
const URL_ = pick(['KV_REST_API_URL', 'UPSTASH_REDIS_REST_URL', 'REST_API_URL', 'REDIS_REST_URL']);
const TOKEN = pick(['KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_TOKEN', 'REST_API_TOKEN', 'REDIS_REST_TOKEN']);
async function cmd(...args) {
  if (!URL_ || !TOKEN) throw new Error('저장소(Upstash Redis)가 연결되지 않았어요');
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
const WEEK = 60 * 60 * 24 * 14;
const kst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
module.exports = {
  cmd,
  kst,
  incr: async (k, by = 1) => { const v = await cmd('INCRBY', k, by); if (Number(v) === by) await cmd('EXPIRE', k, 60 * 60 * 24 * 180); return v; },
  set: (k, v) => cmd('SET', k, JSON.stringify(v), 'EX', WEEK),
  get: async (k) => { const v = await cmd('GET', k); return v ? JSON.parse(v) : null; },
};

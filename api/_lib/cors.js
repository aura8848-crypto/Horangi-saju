const SITE = process.env.SITE_URL || 'https://aura8848-crypto.github.io/Horangi-saju/';
const ORIGINS = [new URL(SITE).origin, 'http://localhost:8766'];
module.exports = function cors(req, res) {
  const o = req.headers.origin;
  if (ORIGINS.includes(o)) res.setHeader('Access-Control-Allow-Origin', o);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  return false;
};
module.exports.SITE = SITE;

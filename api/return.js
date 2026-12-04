// 결제를 마친 손님을 사주 사이트로 되돌려 보내요 (GET·POST 모두 받음)
const { SITE } = require('./_lib/cors');
module.exports = (req, res) => {
  const order = String((req.query && req.query.order) || '').replace(/[^a-zA-Z0-9]/g, '');
  res.statusCode = 302;
  res.setHeader('Location', `${SITE}?order=${order}`);
  res.end();
};

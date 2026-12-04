// 설정 점검용: 값은 절대 보여 주지 않고, 설정됐는지만 알려 줘요.
const has = (re) => Object.keys(process.env).some(n => re.test(n) && process.env[n]);
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    payapp_userid: !!process.env.PAYAPP_USERID,
    payapp_linkkey: !!process.env.PAYAPP_LINKKEY,
    payapp_linkval: !!process.env.PAYAPP_LINKVAL,
    storage_url: has(/(^|_)REST_API_URL$|REDIS_REST_URL$/),
    storage_token: has(/(^|_)REST_API_TOKEN$|REDIS_REST_TOKEN$/),
  });
};

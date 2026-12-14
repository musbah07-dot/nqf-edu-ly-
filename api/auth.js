// Starts GitHub sign-in for the /admin control panel.
// Needs env vars GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET (from a GitHub OAuth App).
const crypto = require('crypto');
module.exports = (req, res) => {
  const state = crypto.randomBytes(16).toString('hex');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  res.setHeader('Set-Cookie', `oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  const u = new URL('https://github.com/login/oauth/authorize');
  u.searchParams.set('client_id', process.env.GITHUB_CLIENT_ID || '');
  u.searchParams.set('redirect_uri', `https://${host}/api/callback`);
  u.searchParams.set('scope', 'repo,user');
  u.searchParams.set('state', state);
  res.statusCode = 302;
  res.setHeader('Location', u.toString());
  res.end();
};

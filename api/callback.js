// Finishes GitHub sign-in and hands the token to the Decap CMS window.
module.exports = async (req, res) => {
  const url = new URL(req.url, 'https://x');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = (req.headers.cookie || '').match(/oauth_state=([a-f0-9]+)/);
  let status = 'error', content = { error: 'Sign-in failed' };
  if (code && cookie && cookie[1] === state) {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code })
    });
    const d = await r.json();
    if (d.access_token) { status = 'success'; content = { token: d.access_token, provider: 'github' }; }
  }
  const msg = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`);
  const origin = JSON.stringify(`https://${req.headers['x-forwarded-host'] || req.headers.host}`);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Set-Cookie', 'oauth_state=; Path=/api; Max-Age=0');
  res.end(`<!doctype html><script>
(function(){var o=${origin};function r(e){if(e.origin!==o)return;window.opener.postMessage(${msg},o);window.removeEventListener('message',r)}
window.addEventListener('message',r);window.opener&&window.opener.postMessage('authorizing:github',o)})();
</script>`);
};

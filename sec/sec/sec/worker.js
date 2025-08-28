// faariz-keepalive — Render app-ஐ விழிக்க வைத்துக்கொள்ள ping செய்கிறது
const URLS = [
  'https://faariz-license-sever-2.onrender.com/ping',
  'https://faariz-license-sever-2.onrender.com/healthz',
];

async function pingAll() {
  const jobs = URLS.map(u =>
    fetch(u, { cf: { cacheTtl: 0, cacheEverything: false } })
      .then(r => (console.log('PING', u, r.status), r.status))
      .catch(e => (console.log('PING_FAIL', u, e?.message), null))
  );
  return Promise.all(jobs);
}

export default {
  // Browser-ல நீங்கள் hit பண்ணலாம்: /run
  async fetch(req, env, ctx) {
    const { pathname } = new URL(req.url);
    if (pathname === '/run') {
      ctx.waitUntil(pingAll());
      return new Response('keepalive: run', { status: 200 });
    }
    return new Response('ok', { status: 200 });
  },
  // Cron job
  async scheduled(_event, _env, ctx) {
    ctx.waitUntil(pingAll());
  }
};

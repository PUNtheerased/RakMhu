// Bind a D1 database named DB. Route only /api/together* to this Worker.
const opensAt = Date.parse('2027-01-01T00:00:00+07:00');
const origins = ['https://rakmhu.puntheerased.com', 'https://puntheerased.github.io'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    if (url.pathname !== '/api/together') return new Response(null, {status:404});
    if (origin && origin !== url.origin && !origins.includes(origin)) {
      return new Response(null, {status:403});
    }
    const headers = {
      'Cache-Control':'no-store',
      'Access-Control-Allow-Origin':origin || url.origin,
      'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers':'X-Start-Key',
      'Vary':'Origin'
    };
    const reply = (status, since = null) =>
      Response.json({since, now:Date.now()}, {status, headers});
    if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
    if (!['GET','POST'].includes(request.method)) return reply(405);
    const received = Date.now();
    if (received < opensAt) return reply(request.method === 'GET' ? 200 : 409);
    try {
      const db = env.DB;
      await db.prepare('CREATE TABLE IF NOT EXISTS couple (id INTEGER PRIMARY KEY CHECK (id=1), since INTEGER NOT NULL)').run();
      const read = () => db.prepare('SELECT since FROM couple WHERE id=1').first('since');
      if (request.method === 'POST') {
        if (env.START_KEY && request.headers.get('X-Start-Key') !== env.START_KEY) {
          const existing = await read();
          return existing ? reply(200, existing) : reply(403);
        }
        // Only the first successful write can create the single row.
        await db.prepare('INSERT INTO couple (id,since) VALUES (1,?) ON CONFLICT(id) DO NOTHING').bind(received).run();
      }
      return reply(200, await read());
    } catch {
      return reply(503);
    }
  }
};

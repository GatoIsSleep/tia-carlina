// Worker de Cloudflare: contador de visitantes de la carta de Tía Carlina.
// GET  /visitas -> { visitas }      (solo lee)
// POST /visitas -> { visitas }      (suma 1 y devuelve el total)
const SITE = 'https://gatoissleep.github.io';
const ALLOWED = new Set([SITE, 'http://127.0.0.1:8766', 'http://localhost:8766']);

function headers(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED.has(origin) ? origin : SITE,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const h = headers(origin);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (url.pathname !== '/visitas') return new Response('{"error":"no encontrado"}', { status: 404, headers: h });

    try {
      let row;
      if (req.method === 'POST') {
        if (!ALLOWED.has(origin)) return new Response('{"error":"origen no permitido"}', { status: 403, headers: h });
        row = await env.DB.prepare('UPDATE contador SET visitas = visitas + 1 WHERE id = 1 RETURNING visitas').first();
      } else {
        row = await env.DB.prepare('SELECT visitas FROM contador WHERE id = 1').first();
      }
      return new Response(JSON.stringify({ visitas: row ? row.visitas : 0 }), { status: 200, headers: h });
    } catch (e) {
      console.error(e);
      return new Response('{"error":"error interno"}', { status: 500, headers: h });
    }
  },
};

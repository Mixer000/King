// Sirve el juego y reenvía /api/* al servidor (marcha-api) por un enlace interno de Cloudflare.
// Así el juego y la API comparten dirección: sin CORS ni un segundo dominio que pueda bloquearse.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      url.pathname = url.pathname.slice(4) || '/';
      return env.API.fetch(new Request(url.toString(), req));
    }
    return env.ASSETS.fetch(req);
  },
};

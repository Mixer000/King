// Sirve el juego y reenvía /api/* al servidor (marcha-api) por un enlace interno de Cloudflare.
// Así el juego y la API comparten dirección: sin CORS ni un segundo dominio que pueda bloquearse.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // Verificación de la app Android (TWA). Las huellas se configuran en wrangler.jsonc (ANDROID_SHA256, separadas por coma).
    if (url.pathname === '/.well-known/assetlinks.json') {
      const fps = (env.ANDROID_SHA256 || '').split(',').map(s => s.trim()).filter(Boolean);
      const body = fps.length ? [{ relation: ['delegate_permission/common.handle_all_urls'],
        target: { namespace: 'android_app', package_name: env.ANDROID_PACKAGE, sha256_cert_fingerprints: fps } }] : [];
      return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
    }
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      url.pathname = url.pathname.slice(4) || '/';
      return env.API.fetch(new Request(url.toString(), req));
    }
    return env.ASSETS.fetch(req);
  },
};

// Google: verificar inicio de sesión (ID token) y compras de Google Play.
import { HttpError, b64url, b64urlDecode } from './util.js';

let certCache = { at: 0, keys: [] };

async function googleKeys() {
  if (Date.now() - certCache.at < 3600_000 && certCache.keys.length) return certCache.keys;
  let r;
  try { r = await fetch('https://www.googleapis.com/oauth2/v3/certs'); } catch { throw new HttpError(502, 'google_certs'); }
  if (!r.ok) throw new HttpError(502, 'google_certs');
  const j = await r.json();
  certCache = { at: Date.now(), keys: j.keys || [] };
  return certCache.keys;
}

// Verifica un ID token de "Iniciar sesión con Google" y devuelve sus datos.
export async function verifyGoogleIdToken(idToken, clientId) {
  if (!clientId) throw new HttpError(501, 'google_not_configured', 'Inicio con Google aún no configurado');
  const parts = String(idToken || '').split('.');
  if (parts.length !== 3) throw new HttpError(401, 'bad_token');
  let head, body;
  try {
    head = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[0])));
    body = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[1])));
  } catch { throw new HttpError(401, 'bad_token'); }
  if (head.alg !== 'RS256') throw new HttpError(401, 'bad_token');
  const jwk = (await googleKeys()).find(k => k.kid === head.kid);
  if (!jwk) throw new HttpError(401, 'bad_token');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlDecode(parts[2]),
    new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) throw new HttpError(401, 'bad_token');
  const nowS = Math.floor(Date.now() / 1000);
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(body.iss)) throw new HttpError(401, 'bad_token');
  if (body.aud !== clientId) throw new HttpError(401, 'bad_token');
  if (!(body.exp > nowS - 60)) throw new HttpError(401, 'token_expired');
  return { sub: body.sub, email: body.email, name: body.given_name || body.name };
}

// ---------- Google Play (compras) ----------
function pemToDer(pem) {
  const b = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const bin = atob(b);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

let saToken = { at: 0, tok: null };

async function playAccessToken(saJson) {
  if (saToken.tok && Date.now() - saToken.at < 50 * 60_000) return saToken.tok;
  const sa = JSON.parse(saJson);
  const iat = Math.floor(Date.now() / 1000);
  const enc = o => b64url(new TextEncoder().encode(JSON.stringify(o)));
  const unsigned = enc({ alg: 'RS256', typ: 'JWT' }) + '.' + enc({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher',
    aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600,
  });
  const key = await crypto.subtle.importKey('pkcs8', pemToDer(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(unsigned));
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + unsigned + '.' + b64url(sig),
  });
  if (!r.ok) throw new HttpError(502, 'play_auth');
  saToken = { at: Date.now(), tok: (await r.json()).access_token };
  return saToken.tok;
}

// Consulta la compra en Google Play. Devuelve {orderId} si está pagada.
export async function verifyPlayPurchase(env, productId, purchaseToken) {
  if (!env.GOOGLE_SA) throw new HttpError(501, 'play_not_configured', 'Compras reales aún no configuradas');
  const tok = await playAccessToken(env.GOOGLE_SA);
  const base = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/' +
    encodeURIComponent(env.PLAY_PACKAGE) + '/purchases/products/' + encodeURIComponent(productId) +
    '/tokens/' + encodeURIComponent(purchaseToken);
  const r = await fetch(base, { headers: { authorization: 'Bearer ' + tok } });
  if (r.status === 404 || r.status === 400) throw new HttpError(400, 'purchase_invalid');
  if (!r.ok) throw new HttpError(502, 'play_error');
  const p = await r.json();
  if (p.purchaseState !== 0) throw new HttpError(400, 'purchase_not_paid'); // 0 = pagada
  if (p.acknowledgementState === 0) {
    await fetch(base + ':acknowledge', { method: 'POST', headers: { authorization: 'Bearer ' + tok, 'content-type': 'application/json' }, body: '{}' });
  }
  return { orderId: p.orderId || null };
}

// Utilidades comunes

export class HttpError extends Error {
  constructor(status, code, msg) { super(msg || code); this.status = status; this.code = code; }
}

export const now = () => Date.now();

export function b64url(bytes) {
  let s = '';
  const a = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function b64urlDecode(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function randomToken(bytes = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

export async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return b64url(d);
}

export function cleanName(n) {
  const s = String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16);
  if (s.length < 2) throw new HttpError(400, 'bad_name', 'El nombre debe tener entre 2 y 16 caracteres');
  return s;
}

export async function readJson(req, max = 300_000) {
  const len = +(req.headers.get('content-length') || 0);
  if (len > max) throw new HttpError(413, 'too_large');
  const txt = await req.text();
  if (txt.length > max) throw new HttpError(413, 'too_large');
  if (!txt) return {};
  try { return JSON.parse(txt); } catch { throw new HttpError(400, 'bad_json'); }
}

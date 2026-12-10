// Prueba la verificación de ID tokens de Google con claves simuladas
import { verifyGoogleIdToken } from '../src/google.js';
const kp = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: 'SHA-256' }, true, ['sign','verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', kp.publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' };
globalThis.fetch = async () => new Response(JSON.stringify({ keys: [jwk] }));
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function tok(body, key = kp.privateKey) {
  const u = b64({ alg: 'RS256', kid: 'k1' }) + '.' + b64(body);
  const s = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(u));
  return u + '.' + Buffer.from(s).toString('base64url');
}
const CID = 'abc.apps.googleusercontent.com', now = Math.floor(Date.now() / 1000);
const good = { iss: 'https://accounts.google.com', aud: CID, sub: '123', exp: now + 600, given_name: 'Dani' };
let f = 0; const t = async (name, p, expectOk) => { try { await p; console.log(expectOk ? '✔' : '✘', name); if (!expectOk) f++ } catch (e) { console.log(expectOk ? '✘' : '✔', name, expectOk ? e.code : ''); if (expectOk) f++ } };
await t('token válido', verifyGoogleIdToken(await tok(good), CID), true);
await t('otra app (aud) rechazado', verifyGoogleIdToken(await tok({ ...good, aud: 'otra' }), CID), false);
await t('vencido rechazado', verifyGoogleIdToken(await tok({ ...good, exp: now - 3600 }), CID), false);
await t('emisor falso rechazado', verifyGoogleIdToken(await tok({ ...good, iss: 'evil.com' }), CID), false);
const other = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1,0,1]), hash: 'SHA-256' }, true, ['sign','verify']);
await t('firma falsa rechazada', verifyGoogleIdToken(await tok(good, other.privateKey), CID), false);
console.log(f ? f + ' fallaron' : 'Verificación de Google OK'); process.exit(f ? 1 : 0);

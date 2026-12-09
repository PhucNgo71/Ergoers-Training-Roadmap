const {createCipheriv, createDecipheriv, createHash, createHmac, randomBytes} = require('node:crypto');

const idleMs = 2 * 60 * 60 * 1000;
const renewBeforeMs = 5 * 60 * 1000;
const cookieName = '__Host-ergo_academy_otp';
const aad = Buffer.from('ergovn-roadmap:otp-renewal:v1');
const keyPattern = /^[A-Za-z0-9_-]{43}$/;
const cookiePattern = /^[A-Za-z0-9_-]+$/;

function key() {
 const secret = process.env.ERGO_HUB_ROADMAP_SECRET;
 return secret && keyPattern.test(secret) ? createHmac('sha256', secret).update(aad).digest() : null;
}

function hasManagedSessions() {
 return !!key();
}

function parseCookies(header) {
 const cookies = new Map();
 for (const part of String(header || '').split(';')) {
  const pair = part.trim();
  const index = pair.indexOf('=');
  if (index > 0 && !cookies.has(pair.slice(0, index))) cookies.set(pair.slice(0, index), pair.slice(index + 1));
 }
 return cookies;
}

function renewalCookie(value, age) {
 return cookieName + '=' + value + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + age;
}

const tokenKey = token => createHash('sha256').update(token).digest('base64url');

function refreshFromResponse(data, userId, idleUntil, now = Date.now()) {
 if (typeof userId !== 'string' || !userId || userId.length > 200 ||
     typeof data?.access_token !== 'string' || !data.access_token || data.access_token.length > 3800 ||
     typeof data?.refresh_token !== 'string' || !data.refresh_token || data.refresh_token.length > 1500 ||
     !Number.isFinite(data.expires_in) || data.expires_in <= 0 || data.expires_in > 604800) return null;
 return {userId, refreshToken: data.refresh_token, tokenKey: tokenKey(data.access_token),
  accessExpiresAt: now + Math.floor(data.expires_in * 1000), idleUntil};
}

function readManagedSession(cookies, now = Date.now()) {
 const value = cookies.get(cookieName);
 const secret = key();
 if (!secret || !value || value.length > 3600 || !cookiePattern.test(value)) return null;
 try {
  const bytes = Buffer.from(value, 'base64url');
  if (bytes.length <= 28) return null;
  const cipher = createDecipheriv('aes-256-gcm', secret, bytes.subarray(0, 12));
  cipher.setAAD(aad);
  cipher.setAuthTag(bytes.subarray(12, 28));
  const session = JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)), cipher.final()]).toString('utf8'));
  if (typeof session?.userId !== 'string' || !session.userId || session.userId.length > 200 ||
      typeof session.refreshToken !== 'string' || !session.refreshToken || session.refreshToken.length > 1500 ||
      typeof session.tokenKey !== 'string' || !keyPattern.test(session.tokenKey) ||
      !Number.isSafeInteger(session.accessExpiresAt) || !Number.isSafeInteger(session.idleUntil) ||
      session.idleUntil <= now || session.idleUntil > now + idleMs) return null;
  return session;
 } catch {
  return null;
 }
}

function managedCookies(session, accessToken, accessCookie, now = Date.now()) {
 const secret = key();
 const idle = Math.floor((session.idleUntil - now) / 1000);
 const access = Math.min(idle, Math.floor((session.accessExpiresAt - now) / 1000));
 if (!secret || idle <= 0 || access <= 0 || tokenKey(accessToken) !== session.tokenKey) return null;
 const iv = randomBytes(12);
 const cipher = createCipheriv('aes-256-gcm', secret, iv);
 cipher.setAAD(aad);
 const encrypted = Buffer.concat([cipher.update(JSON.stringify(session), 'utf8'), cipher.final()]);
 const sealed = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
 const tokenCookie = accessCookie(accessToken, access);
 if (sealed.length > 3600 || tokenCookie.length > 4000) return null;
 return [tokenCookie, renewalCookie(sealed, idle)];
}

module.exports = {
 hasManagedSessions, idleMs, managedCookies, parseCookies, readManagedSession, refreshFromResponse,
 renewalCookie, renewBeforeMs, tokenKey,
};

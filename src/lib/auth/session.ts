// Sesi admin berbasis cookie httpOnly yang ditandatangani HMAC-SHA256.
// Hanya memakai Web Crypto agar bisa dipakai di middleware (Edge) maupun route handler (Node).

export const SESSION_COOKIE = "mifda_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 jam

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const b64 =
      input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) return null;
  return secret;
}

async function hmac(secret: string, data: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return new Uint8Array(sig);
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function isAuthConfigured(): boolean {
  return Boolean(getSecret() && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
}

// Membandingkan dua string tanpa membocorkan panjang/isi lewat waktu eksekusi.
export async function safeEqual(a: string, b: string): Promise<boolean> {
  const secret = getSecret();
  if (!secret) return false;
  const [ha, hb] = await Promise.all([hmac(secret, a), hmac(secret, b)]);
  return timingSafeEqual(ha, hb);
}

export async function createSessionToken(email: string): Promise<string> {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET belum diatur");
  const payload = toBase64Url(
    encoder.encode(JSON.stringify({ sub: email, exp: Date.now() + SESSION_MAX_AGE * 1000 }))
  );
  const sig = toBase64Url(await hmac(secret, payload));
  return `${payload}.${sig}`;
}

export async function verifySessionToken(token: string): Promise<{ sub: string } | null> {
  const secret = getSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;

  const given = fromBase64Url(sig);
  if (!given) return null;
  const expected = await hmac(secret, payload);
  if (!timingSafeEqual(given, expected)) return null;

  const raw = fromBase64Url(payload);
  if (!raw) return null;
  try {
    const data = JSON.parse(decoder.decode(raw)) as { sub?: unknown; exp?: unknown };
    if (typeof data.sub !== "string" || typeof data.exp !== "number") return null;
    if (data.exp < Date.now()) return null;
    return { sub: data.sub };
  } catch {
    return null;
  }
}

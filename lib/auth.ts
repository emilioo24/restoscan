const SECRET = process.env.ADMIN_SECRET || "restoscan-secret-changeme";

async function getKey(usage: "sign" | "verify") {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage]
  );
}

export async function createToken(payload: Record<string, unknown>): Promise<string> {
  const data = JSON.stringify({ ...payload, exp: Date.now() + 86400000 }); // 24h
  const encoded = btoa(data);
  const key = await getKey("sign");
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(encoded));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig)));
  return `${encoded}.${sigB64}`;
}

export async function verifyToken(token: string): Promise<Record<string, unknown> | null> {
  try {
    const [encoded, sigB64] = token.split(".");
    if (!encoded || !sigB64) return null;
    const key = await getKey("verify");
    const sig = Uint8Array.from(atob(sigB64), (c) => c.charCodeAt(0));
    const valid = await crypto.subtle.verify("HMAC", key, sig, new TextEncoder().encode(encoded));
    if (!valid) return null;
    const payload = JSON.parse(atob(encoded));
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

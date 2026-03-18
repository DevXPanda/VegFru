import { SignJWT } from "jose";

const issuer = "https://fruits-shop.local";
const audience = "fruits-shop";

function secretKey() {
  const raw = process.env.AUTH_JWT_SECRET ?? "dev-insecure-secret-change-me";
  return new TextEncoder().encode(raw);
}

export async function signUserJwt(params: { sub: string; role: string; sessionExpMs: number }) {
  const now = Math.floor(Date.now() / 1000);
  const exp = Math.floor(params.sessionExpMs / 1000);
  return await new SignJWT({ role: params.role })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuer(issuer)
    .setAudience(audience)
    .setSubject(params.sub)
    .setIssuedAt(now)
    .setExpirationTime(exp)
    .sign(secretKey());
}


import { randomSaltHex } from "./crypto";

const iterations = 120_000;
const keylen = 32;

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function deriveKey(password: string) {
  return await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
}

export async function hashPassword(password: string) {
  const salt = randomSaltHex(16);
  const key = await deriveKey(password);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: fromHex(salt),
      iterations,
      hash: "SHA-256",
    },
    key,
    keylen * 8,
  );
  return { salt, hash: toHex(bits), algo: `pbkdf2_sha256_${iterations}_${keylen}` };
}

export async function verifyPassword(password: string, salt: string, expectedHashHex: string) {
  const key = await deriveKey(password);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: fromHex(salt),
      iterations,
      hash: "SHA-256",
    },
    key,
    keylen * 8,
  );
  return toHex(bits) === expectedHashHex;
}


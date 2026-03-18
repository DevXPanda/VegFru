import type { QueryCtx, MutationCtx, ActionCtx } from "../_generated/server";
import { jwtVerify } from "jose";

import type { AuthedUser } from "./auth";

const issuer = "https://fruits-shop.local";
const audience = "fruits-shop";

function secretKey() {
  const raw = process.env.AUTH_JWT_SECRET ?? "dev-insecure-secret-change-me";
  return new TextEncoder().encode(raw);
}

export async function getAuthUserFromJwt(
  ctx: QueryCtx | MutationCtx | ActionCtx,
  token: string | null | undefined,
): Promise<AuthedUser | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      issuer,
      audience,
    });

    const sub = payload.sub;
    if (!sub) return null;

    const user = await ctx.db.get(sub as any);
    if (!user) return null;
    if (!user.active) return null;

    return user as AuthedUser;
  } catch {
    return null;
  }
}


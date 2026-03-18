import type { QueryCtx, MutationCtx, ActionCtx } from "../_generated/server";

export type Role = "customer" | "owner" | "admin" | "delivery";

export type AuthedUser = {
  _id: any;
  role: Role;
  phone?: string;
  email?: string;
  name?: string;
  shopId?: any;
  active: boolean;
};

async function getIdentity(ctx: QueryCtx | MutationCtx | ActionCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;
  return identity;
}

export async function getAuthUser(ctx: QueryCtx | MutationCtx | ActionCtx) {
  const identity = await getIdentity(ctx);
  if (!identity) return null;

  const session = await ctx.db
    .query("sessions")
    .withIndex("by_tokenHash", (q) => q.eq("tokenHash", identity.tokenIdentifier))
    .unique();

  if (!session) return null;
  if (session.expiresAt <= Date.now()) return null;

  const userId = identity.subject;
  const user = await ctx.db.get(userId as any);
  if (!user) return null;
  if (!user.active) return null;

  return user as AuthedUser;
}

export function requireUser(user: AuthedUser | null): AuthedUser {
  if (!user) throw new Error("Unauthorized");
  return user;
}

export function requireRole(user: AuthedUser, roles: Role | Role[]) {
  const allow = Array.isArray(roles) ? roles : [roles];
  if (!allow.includes(user.role)) throw new Error("Forbidden");
}


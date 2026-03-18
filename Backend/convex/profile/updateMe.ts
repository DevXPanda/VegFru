import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const updateMe = mutation({
  args: {
    token: v.optional(v.string()),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = requireUser(
      (await getAuthUserFromJwt(ctx, args.token)) ?? (await getAuthUser(ctx)),
    );
    requireRole(user, "customer");

    const now = Date.now();
    const patch: Record<string, unknown> = { updatedAt: now };
    if (args.name !== undefined) patch.name = args.name;
    if (args.email !== undefined) patch.email = args.email;
    if (Object.keys(patch).length > 1) {
      await ctx.db.patch(user._id, patch);
    }
    return { ok: true };
  },
});

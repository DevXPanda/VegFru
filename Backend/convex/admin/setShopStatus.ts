import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const setShopStatus = mutation({
  args: {
    shopId: v.id("shops"),
    status: v.union(v.literal("pending"), v.literal("active"), v.literal("suspended")),
  },
  handler: async (ctx, { shopId, status }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "admin");

    const shop = await ctx.db.get(shopId);
    if (!shop) throw new Error("Shop not found");

    await ctx.db.patch(shopId, { status, updatedAt: Date.now() });
    return { ok: true };
  },
});


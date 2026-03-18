import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const addAddress = mutation({
  args: {
    token: v.optional(v.string()),
    label: v.optional(v.string()),
    name: v.string(),
    phone: v.string(),
    line1: v.string(),
    line2: v.optional(v.string()),
    city: v.string(),
    state: v.string(),
    pincode: v.string(),
    isDefault: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = requireUser(
      (await getAuthUserFromJwt(ctx, args.token)) ?? (await getAuthUser(ctx)),
    );
    requireRole(user, "customer");

    const now = Date.now();
    const isDefault = args.isDefault ?? false;

    if (isDefault) {
      const existing = await ctx.db
        .query("userAddresses")
        .withIndex("by_userId", (q) => q.eq("userId", user._id))
        .collect();
      for (const a of existing) {
        await ctx.db.patch(a._id, { isDefault: false, updatedAt: now });
      }
    }

    return await ctx.db.insert("userAddresses", {
      userId: user._id,
      label: args.label,
      name: args.name,
      phone: args.phone,
      line1: args.line1,
      line2: args.line2,
      city: args.city,
      state: args.state,
      pincode: args.pincode,
      isDefault,
      createdAt: now,
      updatedAt: now,
    });
  },
});

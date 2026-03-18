import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const updateAddress = mutation({
  args: {
    token: v.optional(v.string()),
    addressId: v.id("userAddresses"),
    label: v.optional(v.string()),
    name: v.optional(v.string()),
    phone: v.optional(v.string()),
    line1: v.optional(v.string()),
    line2: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    pincode: v.optional(v.string()),
    isDefault: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = requireUser(
      (await getAuthUserFromJwt(ctx, args.token)) ?? (await getAuthUser(ctx)),
    );
    requireRole(user, "customer");

    const addr = await ctx.db.get(args.addressId);
    if (!addr || addr.userId !== user._id) throw new Error("Address not found");

    const now = Date.now();
    const patch: Record<string, unknown> = { updatedAt: now };
    if (args.label !== undefined) patch.label = args.label;
    if (args.name !== undefined) patch.name = args.name;
    if (args.phone !== undefined) patch.phone = args.phone;
    if (args.line1 !== undefined) patch.line1 = args.line1;
    if (args.line2 !== undefined) patch.line2 = args.line2;
    if (args.city !== undefined) patch.city = args.city;
    if (args.state !== undefined) patch.state = args.state;
    if (args.pincode !== undefined) patch.pincode = args.pincode;
    if (args.isDefault === true) {
      const list = await ctx.db
        .query("userAddresses")
        .withIndex("by_userId", (q) => q.eq("userId", user._id))
        .collect();
      for (const a of list) {
        await ctx.db.patch(a._id, { isDefault: a._id === args.addressId, updatedAt: now });
      }
    } else if (args.isDefault === false) {
      patch.isDefault = false;
    }

    await ctx.db.patch(args.addressId, patch);
    return { ok: true };
  },
});

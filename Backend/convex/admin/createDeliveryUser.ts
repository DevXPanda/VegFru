import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const createDeliveryUser = mutation({
  args: { phone: v.string(), name: v.optional(v.string()) },
  handler: async (ctx, { phone, name }) => {
    const admin = requireUser(await getAuthUser(ctx));
    requireRole(admin, "admin");

    const existing = await ctx.db.query("users").withIndex("by_phone", (q) => q.eq("phone", phone)).unique();
    if (existing) throw new Error("Phone already exists");

    const now = Date.now();
    const userId = await ctx.db.insert("users", {
      role: "delivery",
      phone,
      name,
      active: true,
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.insert("deliveryProfiles", {
      userId,
      kycStatus: "pending",
      available: true,
      updatedAt: now,
    });

    return { userId };
  },
});


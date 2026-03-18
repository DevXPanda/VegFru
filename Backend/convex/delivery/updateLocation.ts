import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const updateLocation = mutation({
  args: { lat: v.number(), lng: v.number() },
  handler: async (ctx, { lat, lng }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    const now = Date.now();
    const existing = await ctx.db
      .query("deliveryProfiles")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .unique();

    if (!existing) {
      await ctx.db.insert("deliveryProfiles", {
        userId: user._id,
        kycStatus: "pending",
        available: true,
        currentLatLng: { lat, lng },
        updatedAt: now,
      });
    } else {
      await ctx.db.patch(existing._id, { currentLatLng: { lat, lng }, updatedAt: now });
    }
    return { ok: true };
  },
});


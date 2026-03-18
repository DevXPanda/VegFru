import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const createShop = mutation({
  args: { name: v.string(), address: v.string() },
  handler: async (ctx, { name, address }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, ["owner", "admin"]);

    const now = Date.now();
    const shopId = await ctx.db.insert("shops", {
      name,
      ownerUserId: user._id,
      address,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.patch(user._id, { shopId, updatedAt: now });

    return { shopId };
  },
});


import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const setProductStock = mutation({
  args: { productId: v.id("products"), inStock: v.boolean() },
  handler: async (ctx, { productId, inStock }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, ["owner", "admin"]);

    const p = await ctx.db.get(productId);
    if (!p) throw new Error("Product not found");

    if (user.role === "owner") {
      const shop = await ctx.db.get(p.shopId);
      if (!shop || shop.ownerUserId !== user._id) throw new Error("Forbidden");
    }

    await ctx.db.patch(productId, { inStock, updatedAt: Date.now() });
    return { ok: true };
  },
});


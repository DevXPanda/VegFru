import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const ownerLiveOrdersForShop = query({
  args: { shopId: v.id("shops") },
  handler: async (ctx, { shopId }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, ["owner", "admin"]);

    if (user.role === "owner") {
      const shop = await ctx.db.get(shopId);
      if (!shop || shop.ownerUserId !== user._id) throw new Error("Forbidden");
    }

    const orders = await ctx.db
      .query("orders")
      .withIndex("by_shopId", (q) => q.eq("shopId", shopId))
      .order("desc")
      .collect();

    return orders.map((o) => ({
      id: o._id,
      status: o.status,
      paymentMode: o.paymentMode,
      totals: o.totals,
      deliveryAddress: o.deliveryAddress,
      assignedDeliveryUserId: o.assignedDeliveryUserId ?? null,
      createdAt: o.createdAt,
    }));
  },
});


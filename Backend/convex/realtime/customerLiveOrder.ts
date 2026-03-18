import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const customerLiveOrder = query({
  args: { orderId: v.id("orders") },
  handler: async (ctx, { orderId }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "customer");

    const order = await ctx.db.get(orderId);
    if (!order) return null;
    if (order.customerUserId !== user._id) throw new Error("Forbidden");

    const events = await ctx.db
      .query("orderEvents")
      .withIndex("by_orderId_time", (q) => q.eq("orderId", orderId))
      .order("asc")
      .collect();

    return {
      id: order._id,
      status: order.status,
      paymentMode: order.paymentMode,
      totals: order.totals,
      assignedDeliveryUserId: order.assignedDeliveryUserId ?? null,
      updatedAt: order.updatedAt,
      events: events.map((e) => ({
        type: e.type,
        fromStatus: e.fromStatus ?? null,
        toStatus: e.toStatus ?? null,
        message: e.message ?? null,
        createdAt: e.createdAt,
      })),
    };
  },
});


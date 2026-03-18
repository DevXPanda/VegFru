import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { canTransition, type OrderStatus } from "../orders/state";

export const updateOrderStatus = mutation({
  args: {
    orderId: v.id("orders"),
    status: v.union(
      v.literal("picked_up"),
      v.literal("out_for_delivery"),
      v.literal("delivered"),
      v.literal("failed"),
    ),
  },
  handler: async (ctx, { orderId, status }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    const order = await ctx.db.get(orderId);
    if (!order) throw new Error("Order not found");
    if (order.assignedDeliveryUserId !== user._id) throw new Error("Forbidden");

    const from = order.status as OrderStatus;
    const to = status as OrderStatus;
    if (!canTransition(from, to)) throw new Error("Invalid status transition");

    const now = Date.now();
    await ctx.db.patch(orderId, { status: to, updatedAt: now });
    await ctx.db.insert("orderEvents", {
      orderId,
      type: "status_change",
      fromStatus: from,
      toStatus: to,
      actorUserId: user._id,
      message: `Updated by delivery: ${to}`,
      createdAt: now,
    });

    return { ok: true };
  },
});


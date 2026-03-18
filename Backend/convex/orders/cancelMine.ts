import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { canTransition } from "./state";

export const cancelMine = mutation({
  args: { orderId: v.id("orders") },
  handler: async (ctx, { orderId }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "customer");

    const order = await ctx.db.get(orderId);
    if (!order) throw new Error("Order not found");
    if (order.customerUserId !== user._id) throw new Error("Forbidden");

    if (!canTransition(order.status as any, "cancelled")) {
      throw new Error("Order cannot be cancelled now");
    }

    const now = Date.now();
    await ctx.db.patch(orderId, { status: "cancelled", updatedAt: now });
    await ctx.db.insert("orderEvents", {
      orderId,
      type: "status_change",
      fromStatus: order.status,
      toStatus: "cancelled",
      actorUserId: user._id,
      message: "Cancelled by customer",
      createdAt: now,
    });

    return { ok: true };
  },
});


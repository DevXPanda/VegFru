import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const assignDelivery = mutation({
  args: { orderId: v.id("orders"), deliveryUserId: v.id("users") },
  handler: async (ctx, { orderId, deliveryUserId }) => {
    const admin = requireUser(await getAuthUser(ctx));
    requireRole(admin, "admin");

    const order = await ctx.db.get(orderId);
    if (!order) throw new Error("Order not found");

    const deliveryUser = await ctx.db.get(deliveryUserId);
    if (!deliveryUser || deliveryUser.role !== "delivery") throw new Error("Invalid delivery user");

    const now = Date.now();
    await ctx.db.patch(orderId, { assignedDeliveryUserId: deliveryUserId, updatedAt: now });

    const existing = await ctx.db
      .query("deliveryAssignments")
      .withIndex("by_orderId", (q) => q.eq("orderId", orderId))
      .unique();

    if (!existing) {
      await ctx.db.insert("deliveryAssignments", {
        orderId,
        deliveryUserId,
        assignedByUserId: admin._id,
        status: "assigned",
        createdAt: now,
        updatedAt: now,
      });
    } else {
      await ctx.db.patch(existing._id, {
        deliveryUserId,
        assignedByUserId: admin._id,
        status: "assigned",
        updatedAt: now,
      });
    }

    await ctx.db.insert("orderEvents", {
      orderId,
      type: "delivery_assigned",
      actorUserId: admin._id,
      message: `Assigned delivery to ${deliveryUserId}`,
      createdAt: now,
    });

    return { ok: true };
  },
});


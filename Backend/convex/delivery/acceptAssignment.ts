import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const acceptAssignment = mutation({
  args: { orderId: v.id("orders") },
  handler: async (ctx, { orderId }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    const assignment = await ctx.db
      .query("deliveryAssignments")
      .withIndex("by_orderId", (q) => q.eq("orderId", orderId))
      .unique();

    if (!assignment) throw new Error("Assignment not found");
    if (assignment.deliveryUserId !== user._id) throw new Error("Forbidden");

    const now = Date.now();
    await ctx.db.patch(assignment._id, { status: "accepted", updatedAt: now });
    await ctx.db.patch(orderId, { assignedDeliveryUserId: user._id, updatedAt: now });
    await ctx.db.insert("orderEvents", {
      orderId,
      type: "delivery_accept",
      actorUserId: user._id,
      message: "Delivery accepted",
      createdAt: now,
    });
    return { ok: true };
  },
});


import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const rejectAssignment = mutation({
  args: { orderId: v.id("orders"), reason: v.optional(v.string()) },
  handler: async (ctx, { orderId, reason }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    const assignment = await ctx.db
      .query("deliveryAssignments")
      .withIndex("by_orderId", (q) => q.eq("orderId", orderId))
      .unique();

    if (!assignment) throw new Error("Assignment not found");
    if (assignment.deliveryUserId !== user._id) throw new Error("Forbidden");

    const now = Date.now();
    await ctx.db.patch(assignment._id, { status: "rejected", updatedAt: now });
    await ctx.db.patch(orderId, { assignedDeliveryUserId: undefined, updatedAt: now });
    await ctx.db.insert("orderEvents", {
      orderId,
      type: "delivery_reject",
      actorUserId: user._id,
      message: reason ? `Rejected: ${reason}` : "Delivery rejected",
      createdAt: now,
    });
    return { ok: true };
  },
});


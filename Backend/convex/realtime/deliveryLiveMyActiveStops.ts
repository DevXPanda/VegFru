import { query } from "../_generated/server";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const deliveryLiveMyActiveStops = query({
  args: {},
  handler: async (ctx) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    const assignments = await ctx.db
      .query("deliveryAssignments")
      .withIndex("by_deliveryUserId", (q) => q.eq("deliveryUserId", user._id))
      .collect();

    const active = assignments.filter((a) => a.status === "assigned" || a.status === "accepted");
    const orders = await Promise.all(active.map((a) => ctx.db.get(a.orderId)));

    return active.map((a, idx) => ({
      assignmentId: a._id,
      assignmentStatus: a.status,
      orderId: a.orderId,
      order: orders[idx]
        ? {
            status: orders[idx]!.status,
            paymentMode: orders[idx]!.paymentMode,
            totals: orders[idx]!.totals,
            deliveryAddress: orders[idx]!.deliveryAddress,
            createdAt: orders[idx]!.createdAt,
          }
        : null,
    }));
  },
});


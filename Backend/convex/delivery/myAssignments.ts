import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const myAssignments = query({
  args: {
    status: v.optional(
      v.union(v.literal("assigned"), v.literal("accepted"), v.literal("rejected"), v.literal("completed")),
    ),
  },
  handler: async (ctx, { status }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "delivery");

    let assigns = await ctx.db
      .query("deliveryAssignments")
      .withIndex("by_deliveryUserId", (q) => q.eq("deliveryUserId", user._id))
      .order("desc")
      .collect();

    if (status) assigns = assigns.filter((a) => a.status === status);

    const orders = await Promise.all(assigns.map((a) => ctx.db.get(a.orderId)));

    return assigns.map((a, idx) => {
      const o = orders[idx];
      return {
        id: a._id,
        orderId: a.orderId,
        status: a.status,
        assignedAt: a.createdAt,
        order: o
          ? {
              status: o.status,
              paymentMode: o.paymentMode,
              totals: o.totals,
              deliveryAddress: o.deliveryAddress,
              shopId: o.shopId,
              createdAt: o.createdAt,
            }
          : null,
      };
    });
  },
});


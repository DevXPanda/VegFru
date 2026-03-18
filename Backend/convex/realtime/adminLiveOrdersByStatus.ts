import { query } from "../_generated/server";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const adminLiveOrdersByStatus = query({
  args: {},
  handler: async (ctx) => {
    const admin = requireUser(await getAuthUser(ctx));
    requireRole(admin, "admin");

    const orders = await ctx.db.query("orders").order("desc").collect();
    const grouped: Record<string, any[]> = {};
    for (const o of orders) {
      const key = o.status;
      (grouped[key] ??= []).push({
        id: o._id,
        shopId: o.shopId,
        customerUserId: o.customerUserId,
        status: o.status,
        paymentMode: o.paymentMode,
        totals: o.totals,
        assignedDeliveryUserId: o.assignedDeliveryUserId ?? null,
        createdAt: o.createdAt,
      });
    }
    return grouped;
  },
});


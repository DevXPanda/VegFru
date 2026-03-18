import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const listMine = query({
  args: { status: v.optional(v.string()), token: v.optional(v.string()) },
  handler: async (ctx, { status, token }) => {
    const user = requireUser((await getAuthUserFromJwt(ctx, token)) ?? (await getAuthUser(ctx)));
    requireRole(user, "customer");

    let orders = await ctx.db
      .query("orders")
      .withIndex("by_customerUserId", (q) => q.eq("customerUserId", user._id))
      .order("desc")
      .collect();

    if (status) orders = orders.filter((o) => o.status === status);

    return orders.map((o) => ({
      id: o._id,
      shopId: o.shopId,
      status: o.status,
      paymentMode: o.paymentMode,
      totals: o.totals,
      createdAt: o.createdAt,
      assignedDeliveryUserId: o.assignedDeliveryUserId ?? null,
    }));
  },
});


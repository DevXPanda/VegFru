import { query } from "../_generated/server";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const metrics = query({
  args: {},
  handler: async (ctx) => {
    const admin = requireUser(await getAuthUser(ctx));
    requireRole(admin, "admin");

    const shops = await ctx.db.query("shops").collect();
    const orders = await ctx.db.query("orders").collect();
    const users = await ctx.db.query("users").collect();

    const byStatus: Record<string, number> = {};
    for (const o of orders) byStatus[o.status] = (byStatus[o.status] ?? 0) + 1;

    return {
      shops: {
        total: shops.length,
        active: shops.filter((s) => s.status === "active").length,
        pending: shops.filter((s) => s.status === "pending").length,
      },
      orders: {
        total: orders.length,
        byStatus,
      },
      users: {
        total: users.length,
        customers: users.filter((u) => u.role === "customer").length,
        owners: users.filter((u) => u.role === "owner").length,
        delivery: users.filter((u) => u.role === "delivery").length,
        admins: users.filter((u) => u.role === "admin").length,
      },
    };
  },
});


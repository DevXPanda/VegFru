import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const listShops = query({
  args: { status: v.optional(v.union(v.literal("pending"), v.literal("active"), v.literal("suspended"))) },
  handler: async (ctx, { status }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "admin");

    const shops = status
      ? await ctx.db.query("shops").withIndex("by_status", (q) => q.eq("status", status)).collect()
      : await ctx.db.query("shops").order("desc").collect();

    return shops.map((s) => ({
      id: s._id,
      name: s.name,
      ownerUserId: s.ownerUserId,
      address: s.address,
      status: s.status,
      createdAt: s.createdAt,
    }));
  },
});


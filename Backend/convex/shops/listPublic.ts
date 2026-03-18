import { query } from "../_generated/server";

export const listPublic = query({
  args: {},
  handler: async (ctx) => {
    const shops = await ctx.db
      .query("shops")
      .withIndex("by_status", (q) => q.eq("status", "active"))
      .collect();

    return shops.map((s) => ({
      id: s._id,
      name: s.name,
      address: s.address,
      geo: s.geo,
    }));
  },
});


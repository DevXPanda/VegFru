import { query } from "../_generated/server";
import { v } from "convex/values";

export const listByShop = query({
  args: {
    shopId: v.id("shops"),
    category: v.optional(v.string()),
    q: v.optional(v.string()),
  },
  handler: async (ctx, { shopId, category, q }) => {
    let items = await ctx.db
      .query("products")
      .withIndex("by_shopId", (qb) => qb.eq("shopId", shopId))
      .collect();

    if (category) items = items.filter((p) => p.category === category);
    if (q) {
      const needle = q.trim().toLowerCase();
      if (needle) items = items.filter((p) => p.title.toLowerCase().includes(needle));
    }

    return items.map((p) => ({
      id: p._id,
      shopId: p.shopId,
      title: p.title,
      description: p.description ?? null,
      images: p.images,
      price: p.price,
      unit: p.unit,
      inStock: p.inStock,
      category: p.category ?? null,
    }));
  },
});


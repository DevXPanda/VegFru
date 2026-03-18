import { query } from "../_generated/server";
import { v } from "convex/values";

export const get = query({
  args: { productId: v.id("products") },
  handler: async (ctx, { productId }) => {
    const p = await ctx.db.get(productId);
    if (!p) return null;
    const shop = await ctx.db.get(p.shopId);
    return {
      id: p._id,
      shopId: p.shopId,
      shopName: shop?.name ?? null,
      title: p.title,
      description: p.description ?? null,
      images: p.images,
      price: p.price,
      unit: p.unit,
      inStock: p.inStock,
      category: p.category ?? null,
    };
  },
});


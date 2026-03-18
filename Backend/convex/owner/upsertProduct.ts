import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const upsertProduct = mutation({
  args: {
    productId: v.optional(v.id("products")),
    shopId: v.id("shops"),
    title: v.string(),
    description: v.optional(v.string()),
    images: v.array(v.string()),
    price: v.number(),
    unit: v.string(),
    inStock: v.boolean(),
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, ["owner", "admin"]);

    const shop = await ctx.db.get(args.shopId);
    if (!shop) throw new Error("Shop not found");
    if (user.role === "owner" && shop.ownerUserId !== user._id) throw new Error("Forbidden");

    const now = Date.now();
    if (!args.productId) {
      const id = await ctx.db.insert("products", {
        shopId: args.shopId,
        title: args.title,
        description: args.description,
        images: args.images,
        price: args.price,
        unit: args.unit,
        inStock: args.inStock,
        category: args.category,
        createdAt: now,
        updatedAt: now,
      });
      return { productId: id };
    }

    const existing = await ctx.db.get(args.productId);
    if (!existing) throw new Error("Product not found");
    if (existing.shopId !== args.shopId) throw new Error("Shop mismatch");

    await ctx.db.patch(args.productId, {
      title: args.title,
      description: args.description,
      images: args.images,
      price: args.price,
      unit: args.unit,
      inStock: args.inStock,
      category: args.category,
      updatedAt: now,
    });
    return { productId: args.productId };
  },
});


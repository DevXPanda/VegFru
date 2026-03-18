import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const createFromCart = mutation({
  args: {
    shopId: v.id("shops"),
    items: v.array(
      v.object({
        productId: v.id("products"),
        qty: v.number(),
      }),
    ),
    paymentMode: v.union(v.literal("cod"), v.literal("online")),
    deliveryAddress: v.object({
      line1: v.string(),
      line2: v.optional(v.string()),
      city: v.string(),
      state: v.string(),
      pincode: v.string(),
      phone: v.string(),
      name: v.string(),
    }),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { shopId, items, paymentMode, deliveryAddress, notes }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "customer");

    const shop = await ctx.db.get(shopId);
    if (!shop || shop.status !== "active") throw new Error("Shop not available");
    if (items.length === 0) throw new Error("Cart empty");

    const products = await Promise.all(items.map((it) => ctx.db.get(it.productId)));
    for (const p of products) {
      if (!p) throw new Error("Product not found");
      if (p.shopId !== shopId) throw new Error("Product shop mismatch");
      if (!p.inStock) throw new Error("Out of stock");
    }

    const now = Date.now();
    const subtotal = items.reduce((sum, it, idx) => sum + (products[idx]!.price * it.qty), 0);
    const deliveryFee = subtotal >= 499 ? 0 : 30;
    const total = subtotal + deliveryFee;

    const orderId = await ctx.db.insert("orders", {
      customerUserId: user._id,
      shopId,
      status: "created",
      paymentMode,
      totals: { subtotal, deliveryFee, total },
      deliveryAddress,
      notes,
      createdAt: now,
      updatedAt: now,
    });

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const p = products[i]!;
      await ctx.db.insert("orderItems", {
        orderId,
        productId: it.productId,
        titleSnapshot: p.title,
        priceSnapshot: p.price,
        qty: it.qty,
        lineTotal: p.price * it.qty,
      });
    }

    await ctx.db.insert("orderEvents", {
      orderId,
      type: "created",
      fromStatus: undefined,
      toStatus: "created",
      actorUserId: user._id,
      message: "Order created",
      createdAt: now,
    });

    return { orderId };
  },
});


import { mutation } from "../_generated/server";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const seedDemo = mutation({
  args: {},
  handler: async (ctx) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, "admin");

    const now = Date.now();

    // Create two owners
    const owner1Id =
      (await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", "owner1@demo.local"))
        .unique())?._id ??
      (await ctx.db.insert("users", {
        role: "owner",
        email: "owner1@demo.local",
        name: "Owner One",
        active: true,
        createdAt: now,
        updatedAt: now,
      }));

    const owner2Id =
      (await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", "owner2@demo.local"))
        .unique())?._id ??
      (await ctx.db.insert("users", {
        role: "owner",
        email: "owner2@demo.local",
        name: "Owner Two",
        active: true,
        createdAt: now,
        updatedAt: now,
      }));

    // Create shops
    const shop1Id = await ctx.db.insert("shops", {
      name: "Green Basket",
      ownerUserId: owner1Id as any,
      address: "Sector 18, Noida",
      status: "active",
      createdAt: now,
      updatedAt: now,
    });

    const shop2Id = await ctx.db.insert("shops", {
      name: "Fresh Orchard",
      ownerUserId: owner2Id as any,
      address: "Indirapuram, Ghaziabad",
      status: "active",
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.patch(owner1Id as any, { shopId: shop1Id, updatedAt: now });
    await ctx.db.patch(owner2Id as any, { shopId: shop2Id, updatedAt: now });

    // Products
    const products = [
      { shopId: shop1Id, title: "Banana", price: 60, unit: "dozen", category: "fruits" },
      { shopId: shop1Id, title: "Apple", price: 180, unit: "kg", category: "fruits" },
      { shopId: shop1Id, title: "Tomato", price: 40, unit: "kg", category: "vegetables" },
      { shopId: shop2Id, title: "Orange", price: 120, unit: "kg", category: "fruits" },
      { shopId: shop2Id, title: "Grapes", price: 160, unit: "kg", category: "fruits" },
      { shopId: shop2Id, title: "Potato", price: 35, unit: "kg", category: "vegetables" },
    ];

    for (const p of products) {
      await ctx.db.insert("products", {
        shopId: p.shopId,
        title: p.title,
        description: `${p.title} — fresh and quality checked.`,
        images: [],
        price: p.price,
        unit: p.unit,
        inStock: true,
        category: p.category,
        createdAt: now,
        updatedAt: now,
      });
    }

    // Delivery user
    const deliveryId =
      (await ctx.db.query("users").withIndex("by_phone", (q) => q.eq("phone", "+910000000001")).unique())?._id ??
      (await ctx.db.insert("users", {
        role: "delivery",
        phone: "+910000000001",
        name: "Delivery One",
        active: true,
        createdAt: now,
        updatedAt: now,
      }));

    await ctx.db.insert("deliveryProfiles", {
      userId: deliveryId as any,
      kycStatus: "verified",
      available: true,
      updatedAt: now,
    });

    return { ok: true, shopIds: [shop1Id, shop2Id], deliveryUserId: deliveryId };
  },
});


import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const updateShop = mutation({
  args: {
    shopId: v.id("shops"),
    name: v.optional(v.string()),
    address: v.optional(v.string()),
    geo: v.optional(v.object({ lat: v.number(), lng: v.number() })),
  },
  handler: async (ctx, { shopId, name, address, geo }) => {
    const user = requireUser(await getAuthUser(ctx));
    requireRole(user, ["owner", "admin"]);

    const shop = await ctx.db.get(shopId);
    if (!shop) throw new Error("Shop not found");
    if (user.role === "owner" && shop.ownerUserId !== user._id) throw new Error("Forbidden");

    const patch: any = { updatedAt: Date.now() };
    if (name !== undefined) patch.name = name;
    if (address !== undefined) patch.address = address;
    if (geo !== undefined) patch.geo = geo;
    await ctx.db.patch(shopId, patch);
    return { ok: true };
  },
});


import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const deleteAddress = mutation({
  args: { token: v.optional(v.string()), addressId: v.id("userAddresses") },
  handler: async (ctx, { token, addressId }) => {
    const user = requireUser((await getAuthUserFromJwt(ctx, token)) ?? (await getAuthUser(ctx)));
    requireRole(user, "customer");

    const addr = await ctx.db.get(addressId);
    if (!addr || addr.userId !== user._id) throw new Error("Address not found");

    await ctx.db.delete(addressId);
    return { ok: true };
  },
});

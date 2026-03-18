import { query } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";
import { getAuthUserFromJwt } from "../lib/authToken";

export const listAddresses = query({
  args: { token: v.optional(v.string()) },
  handler: async (ctx, { token }) => {
    const user = requireUser((await getAuthUserFromJwt(ctx, token)) ?? (await getAuthUser(ctx)));
    requireRole(user, "customer");

    const list = await ctx.db
      .query("userAddresses")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .collect();

    return list.map((a) => ({
      id: a._id,
      label: a.label ?? null,
      name: a.name,
      phone: a.phone,
      line1: a.line1,
      line2: a.line2 ?? null,
      city: a.city,
      state: a.state,
      pincode: a.pincode,
      isDefault: a.isDefault,
    }));
  },
});

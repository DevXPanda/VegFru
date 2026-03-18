import { query } from "../_generated/server";
import { getAuthUser } from "../lib/auth";
import { v } from "convex/values";
import { getAuthUserFromJwt } from "../lib/authToken";

export const me = query({
  args: { token: v.optional(v.string()) },
  handler: async (ctx, { token }) => {
    const user = (await getAuthUserFromJwt(ctx, token)) ?? (await getAuthUser(ctx));
    if (!user) return null;
    return {
      id: user._id,
      role: user.role,
      phone: user.phone,
      email: user.email,
      name: user.name,
      shopId: user.shopId,
    };
  },
});


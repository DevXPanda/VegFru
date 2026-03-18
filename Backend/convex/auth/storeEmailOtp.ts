import { internalMutation } from "../_generated/server";
import { v } from "convex/values";

export const storeEmailOtp = internalMutation({
  args: {
    email: v.string(),
    codeHash: v.string(),
    expiresAt: v.number(),
    attempts: v.number(),
    sentAt: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("emailOtps", args);
  },
});

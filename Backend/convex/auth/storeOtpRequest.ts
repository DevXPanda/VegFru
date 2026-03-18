import { internalMutation } from "../_generated/server";
import { v } from "convex/values";

export const storeOtpRequest = internalMutation({
  args: {
    phone: v.string(),
    codeHash: v.string(),
    expiresAt: v.number(),
    attempts: v.number(),
    sentAt: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("otpRequests", args);
  },
});

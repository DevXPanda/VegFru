import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { sha256Hex, safeEqual } from "../lib/crypto";

export const verifyEmailOtp = mutation({
  args: { email: v.string(), code: v.string() },
  handler: async (ctx, { email, code }) => {
    const normalized = email.toLowerCase().trim();
    const req = await ctx.db
      .query("emailOtps")
      .withIndex("by_email_latest", (q) => q.eq("email", normalized))
      .order("desc")
      .first();

    if (!req) throw new Error("OTP not requested");
    if (req.expiresAt <= Date.now()) throw new Error("OTP expired");
    if (req.attempts >= 5) throw new Error("Too many attempts");

    const [salt, expected] = req.codeHash.split(":");
    const actual = await sha256Hex(`${salt}:${code}`);
    const ok = safeEqual(expected, actual);
    await ctx.db.patch(req._id, { attempts: req.attempts + 1 });
    if (!ok) throw new Error("Invalid OTP");

    return { ok: true };
  },
});

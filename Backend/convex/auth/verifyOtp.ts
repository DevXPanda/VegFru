import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { sha256Hex, safeEqual } from "../lib/crypto";
import { signUserJwt } from "../lib/jwt";
import { hashPassword } from "../lib/password";

export const verifyOtp = mutation({
  args: {
    phone: v.string(),
    code: v.string(),
    // caller chooses which role to log into (customer/delivery)
    role: v.union(v.literal("customer"), v.literal("delivery")),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    password: v.optional(v.string()),
  },
  handler: async (ctx, { phone, code, role, name, email, password }) => {
    const req = await ctx.db
      .query("otpRequests")
      .withIndex("by_phone_latest", (q) => q.eq("phone", phone))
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

    const now = Date.now();

    let user = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phone", phone))
      .unique();

    if (!user) {
      const pw = password ? await hashPassword(password) : null;
      const userId = await ctx.db.insert("users", {
        role,
        phone,
        name,
        email,
        passwordHash: pw?.hash,
        passwordSalt: pw?.salt,
        active: true,
        createdAt: now,
        updatedAt: now,
      });
      user = (await ctx.db.get(userId))!;
    } else if (user.role !== role) {
      // Same phone can’t be both roles in this simple model.
      throw new Error("Account role mismatch");
    } else {
      const patch: any = { updatedAt: now };
      if (name && !user.name) patch.name = name;
      if (email && !user.email) patch.email = email;
      if (password && !user.passwordHash) {
        const pw = await hashPassword(password);
        patch.passwordHash = pw.hash;
        patch.passwordSalt = pw.salt;
      }
      if (Object.keys(patch).length > 1) {
        await ctx.db.patch(user._id, patch);
        user = (await ctx.db.get(user._id))!;
      }
    }

    const expiresAt = now + 30 * 24 * 60 * 60_000;
    const jwt = await signUserJwt({ sub: user._id, role: user.role, sessionExpMs: expiresAt });

    const tokenIdentifier = `https://fruits-shop.local|${user._id}`;

    await ctx.db.insert("sessions", {
      userId: user._id,
      tokenHash: tokenIdentifier,
      expiresAt,
      createdAt: now,
    });

    return {
      token: jwt,
      user: {
        id: user._id,
        role: user.role,
        phone: user.phone,
        name: user.name,
        email: user.email,
        active: user.active,
      },
      expiresAt,
    };
  },
});


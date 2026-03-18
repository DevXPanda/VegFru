import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { hashPassword, verifyPassword } from "../lib/password";
import { signUserJwt } from "../lib/jwt";

export const adminLogin = mutation({
  args: { email: v.string(), password: v.string() },
  handler: async (ctx, { email, password }) => {
    const now = Date.now();

    let user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();

    // If no admin exists yet, bootstrap the first admin from this login.
    if (!user) {
      const { salt, hash } = await hashPassword(password);
      const userId = await ctx.db.insert("users", {
        role: "admin",
        email,
        passwordSalt: salt,
        passwordHash: hash,
        active: true,
        createdAt: now,
        updatedAt: now,
      });
      user = (await ctx.db.get(userId))!;
    }

    if (user.role !== "admin") throw new Error("Not an admin account");
    if (!user.passwordHash || !user.passwordSalt) throw new Error("Admin password not set");
    if (!(await verifyPassword(password, user.passwordSalt, user.passwordHash))) {
      throw new Error("Invalid credentials");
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
      user: { id: user._id, role: user.role, email: user.email, name: user.name, active: user.active },
      expiresAt,
    };
  },
});


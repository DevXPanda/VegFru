import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { getAuthUser, requireRole, requireUser } from "../lib/auth";

export const createOwnerUser = mutation({
  args: { email: v.string(), name: v.optional(v.string()) },
  handler: async (ctx, { email, name }) => {
    const admin = requireUser(await getAuthUser(ctx));
    requireRole(admin, "admin");

    const existing = await ctx.db.query("users").withIndex("by_email", (q) => q.eq("email", email)).unique();
    if (existing) throw new Error("Email already exists");

    const now = Date.now();
    const userId = await ctx.db.insert("users", {
      role: "owner",
      email,
      name,
      active: true,
      createdAt: now,
      updatedAt: now,
    });
    return { userId };
  },
});


"use node";

import { action } from "../_generated/server";
import { v } from "convex/values";
import { internal } from "../_generated/api";
import { randomOtpCode, sha256Hex, randomSaltHex } from "../lib/crypto";

export const requestOtp = action({
  args: { phone: v.string() },
  handler: async (ctx, { phone }) => {
    const code = randomOtpCode(6);
    const salt = randomSaltHex(8);
    const codeHash = await sha256Hex(`${salt}:${code}`);

    const now = Date.now();
    await ctx.runMutation(internal["auth/storeOtpRequest"].storeOtpRequest, {
      phone,
      codeHash: `${salt}:${codeHash}`,
      expiresAt: now + 5 * 60_000,
      attempts: 0,
      sentAt: now,
    });

    // Dev-only: print OTP to server logs.
    console.log(`[OTP] phone=${phone} code=${code}`);

    return { ok: true };
  },
});


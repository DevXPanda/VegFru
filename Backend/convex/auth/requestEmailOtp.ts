"use node";

import { action } from "../_generated/server";
import { v } from "convex/values";
import { internal } from "../_generated/api";
import { randomOtpCode, sha256Hex, randomSaltHex } from "../lib/crypto";
import { vegFruOtpEmailHtml } from "../lib/emailTemplate";

export const requestEmailOtp = action({
  args: { email: v.string() },
  handler: async (ctx, { email }) => {
    const code = randomOtpCode(6);
    const salt = randomSaltHex(8);
    const codeHash = await sha256Hex(`${salt}:${code}`);

    const now = Date.now();
    await ctx.runMutation(internal["auth/storeEmailOtp"].storeEmailOtp, {
      email: email.toLowerCase().trim(),
      codeHash: `${salt}:${codeHash}`,
      expiresAt: now + 10 * 60_000,
      attempts: 0,
      sentAt: now,
    });

    const html = vegFruOtpEmailHtml(code);

    try {
      const nodemailer = await import("nodemailer");
      const host = process.env.SMTP_HOST;
      const port = Number(process.env.SMTP_PORT) || 587;
      const user = process.env.SMTP_USER;
      const pass = process.env.SMTP_PASS;
      const from = process.env.SMTP_FROM || "VegFru Store <noreply@vegfru.store>";

      if (host && user && pass) {
        const transport = nodemailer.default.createTransport({
          host,
          port,
          secure: port === 465,
          auth: { user, pass },
        });
        await transport.sendMail({
          from,
          to: email.trim(),
          subject: "Your VegFru Store verification code",
          html,
        });
      } else {
        console.log(`[Email OTP] email=${email} code=${code}`);
      }
    } catch (err) {
      console.error("[Email OTP] send failed", err);
      console.log(`[Email OTP] email=${email} code=${code}`);
    }

    return { ok: true };
  },
});

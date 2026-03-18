export function vegFruOtpEmailHtml(otp: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VegFru Store - OTP</title>
</head>
<body style="margin:0; font-family: 'Segoe UI', Roboto, sans-serif; background:#f0fdf4;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4; padding: 24px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width: 480px; background:#fff; border-radius: 16px; box-shadow: 0 4px 24px rgba(34,197,94,0.12); overflow: hidden;">
          <tr>
            <td style="padding: 32px 24px; text-align: center; background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);">
              <span style="font-size: 28px;">🥬</span>
              <h1 style="margin: 8px 0 0; color: #fff; font-size: 22px; font-weight: 700;">VegFru Store</h1>
              <p style="margin: 4px 0 0; color: rgba(255,255,255,0.9); font-size: 13px;">Fresh produce, delivered</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px 24px;">
              <h2 style="margin: 0 0 8px; color: #0f172a; font-size: 18px;">Your verification code</h2>
              <p style="margin: 0 0 20px; color: #64748b; font-size: 14px;">Use this code to verify your email. It expires in 10 minutes.</p>
              <div style="background: #f0fdf4; border: 2px solid #22c55e; border-radius: 12px; padding: 16px 24px; text-align: center;">
                <span style="font-size: 28px; font-weight: 800; letter-spacing: 6px; color: #15803d;">${otp}</span>
              </div>
              <p style="margin: 20px 0 0; color: #94a3b8; font-size: 12px;">If you didn’t request this, you can ignore this email.</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 16px 24px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="margin: 0; color: #94a3b8; font-size: 12px;">© VegFru Store · Fresh fruits & vegetables</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
}

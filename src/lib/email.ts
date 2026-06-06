import nodemailer from "nodemailer";

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD not set");
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3001";

type BookingEmailData = {
  to: string;
  name: string;
  round1Mentor: string;
  round2Mentor: string;
  cancelToken: string;
};

export async function sendBookingConfirmation(data: BookingEmailData) {
  const cancelUrl = `${BASE_URL}/zrusit?token=${data.cancelToken}`;
  const transporter = getTransporter();
  const from = `Speed Mentoring AsociaceUX <${process.env.GMAIL_USER}>`;

  await transporter.sendMail({
    from,
    to: data.to,
    subject: "Potvrzení rezervace — Speed Mentoring AsociaceUX",
    html: `
<!DOCTYPE html>
<html lang="cs">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#091C0D;font-family:system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#091C0D;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <tr><td style="background:#0d2410;border-radius:16px 16px 0 0;padding:32px;border:1px solid #1a3d1e;border-bottom:none;">
          <p style="margin:0 0 8px;color:#60C70F;font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:600;">AsociaceUX</p>
          <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;">Speed Mentoring</h1>
          <p style="margin:8px 0 0;color:rgba(255,255,255,0.6);font-size:14px;">Čtvrtek 25. června 2026 od 18:30 · MEWS, I. P. Pavlova</p>
        </td></tr>

        <tr><td style="background:#0d2410;padding:32px;border:1px solid #1a3d1e;border-top:none;border-bottom:none;">
          <p style="margin:0 0 24px;color:rgba(255,255,255,0.8);font-size:16px;">Ahoj <strong style="color:#ffffff;">${data.name}</strong>,</p>
          <p style="margin:0 0 24px;color:rgba(255,255,255,0.7);line-height:1.6;">tvoje rezervace na Speed Mentoring je potvrzena. Těšíme se na tebe!</p>

          <table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
            <tr><td style="padding:16px;background:#091C0D;border-radius:12px 12px 0 0;border:1px solid #1a3d1e;border-bottom:none;">
              <p style="margin:0 0 4px;color:#60C70F;font-size:11px;text-transform:uppercase;letter-spacing:2px;font-weight:600;">Kolo 1</p>
              <p style="margin:0;color:#ffffff;font-size:16px;font-weight:600;">${data.round1Mentor}</p>
            </td></tr>
            <tr><td style="padding:16px;background:#091C0D;border-radius:0 0 12px 12px;border:1px solid #1a3d1e;">
              <p style="margin:0 0 4px;color:#60C70F;font-size:11px;text-transform:uppercase;letter-spacing:2px;font-weight:600;">Kolo 2</p>
              <p style="margin:0;color:#ffffff;font-size:16px;font-weight:600;">${data.round2Mentor}</p>
            </td></tr>
          </table>

          <p style="margin:0;color:rgba(255,255,255,0.5);font-size:14px;">
            Nemůžeš přijít nebo chceš změnit mentory? Zruš rezervaci tady:
          </p>
        </td></tr>

        <tr><td style="background:#0d2410;padding:0 32px 32px;border:1px solid #1a3d1e;border-top:none;border-bottom:none;">
          <a href="${cancelUrl}" style="display:inline-block;margin-top:16px;padding:14px 28px;background:transparent;color:#f87171;border:1px solid #7f1d1d;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;">
            Zrušit rezervaci →
          </a>
        </td></tr>

        <tr><td style="background:#091C0D;border-radius:0 0 16px 16px;padding:24px 32px;border:1px solid #1a3d1e;border-top:none;">
          <p style="margin:0;color:rgba(255,255,255,0.3);font-size:12px;line-height:1.6;">
            Tento email byl odeslán na základě registrace na Speed Mentoring AsociaceUX.<br>
            Pokud jsi se nezaregistroval/a, tento email ignoruj.
          </p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
    `.trim(),
  });
}

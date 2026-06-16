/**
 * Email Service
 *
 * Thin wrapper around nodemailer using SMTP credentials from the environment.
 * If SMTP is not configured, sendMail() becomes a logged no-op so the app keeps
 * working in local/dev without email set up (the request that triggered it must
 * never fail because email is unconfigured).
 *
 * Required env to actually deliver:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
 * Optional:
 *   SMTP_SECURE ("true" for port 465), EMAIL_FROM (defaults to "DealVault <SMTP_USER>")
 *
 * Gmail example:
 *   SMTP_HOST=smtp.gmail.com
 *   SMTP_PORT=465
 *   SMTP_SECURE=true
 *   SMTP_USER=youraddress@gmail.com
 *   SMTP_PASS=<16-char app password>   (Google Account → Security → App passwords)
 *   EMAIL_FROM=DealVault <youraddress@gmail.com>
 */

let nodemailer = null;
let transport = null;

function getTransport() {
  if (transport) return transport;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null; // not configured
  }

  if (!nodemailer) nodemailer = require('nodemailer');

  transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true' || Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  return transport;
}

/**
 * Send an email. Never throws — returns { sent: boolean, reason? }.
 * @param {{ to: string, subject: string, html: string, text?: string }} opts
 */
async function sendMail({ to, subject, html, text }) {
  if (!to) return { sent: false, reason: 'no recipient' };

  const tx = getTransport();
  if (!tx) {
    console.warn(`✉️  [email] SMTP not configured — skipping email "${subject}" to ${to}`);
    return { sent: false, reason: 'smtp not configured' };
  }

  const from = process.env.EMAIL_FROM || `DealVault <${process.env.SMTP_USER}>`;

  try {
    const info = await tx.sendMail({ from, to, subject, html, text });
    console.log(`✉️  [email] sent "${subject}" to ${to} (${info.messageId})`);
    return { sent: true };
  } catch (err) {
    console.error(`⚠️  [email] failed to send "${subject}" to ${to}:`, err.message);
    return { sent: false, reason: err.message };
  }
}

// ── Templates ───────────────────────────────────────────────────────────────

/**
 * DealVault-branded, dark-themed confirmation that an application was received.
 * @param {{ name?: string, issueTitle: string, repoFullName: string, issueUrl?: string }} p
 */
function applicationSubmittedEmail({ name, issueTitle, repoFullName, issueUrl }) {
  const safeName = name || 'there';
  const reviewUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/bounties/my`;

  const subject = 'Your DealVault application has been submitted';

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background-color:#0a0a0c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0c;padding:32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background-color:#121216;border:1px solid #ffffff1a;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:32px 40px 8px 40px;">
                <span style="font-size:22px;font-weight:800;letter-spacing:0.5px;color:#ffffff;">DEALVAULT</span>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 40px 0 40px;">
                <h1 style="margin:0 0 16px 0;font-size:20px;font-weight:700;color:#ffffff;">Application submitted ✅</h1>
                <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#c8c8d0;">Hey ${safeName},</p>
                <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#c8c8d0;">
                  This email confirms your application to work on
                  <a href="${issueUrl || '#'}" style="color:#ffffff;font-weight:600;text-decoration:underline;">${issueTitle}</a>
                  in <span style="color:#ffffff;">${repoFullName}</span>.
                </p>
                <p style="margin:0 0 20px 0;font-size:15px;line-height:1.6;color:#c8c8d0;">
                  ⚠️ Please don't begin work until a maintainer accepts your application. We'll notify you once they review it.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px 0;">
                  <tr>
                    <td style="background-color:#ffffff;border-radius:10px;">
                      <a href="${reviewUrl}" style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:700;color:#0a0a0c;text-decoration:none;">Review your applications</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px 32px 40px;border-top:1px solid #ffffff14;">
                <p style="margin:20px 0 4px 0;font-size:13px;line-height:1.6;color:#8a8a94;">Thanks for building on DealVault 🌊</p>
                <p style="margin:0;font-size:13px;color:#8a8a94;">— The DealVault Team</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `Hey ${safeName},

This email confirms your application to work on "${issueTitle}" in ${repoFullName}.

Please don't begin work until a maintainer accepts your application. We'll notify you once they review it.

Review your applications: ${reviewUrl}

— The DealVault Team`;

  return { subject, html, text };
}

module.exports = { sendMail, applicationSubmittedEmail };

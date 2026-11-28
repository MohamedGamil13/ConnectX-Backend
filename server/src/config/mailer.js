const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

/**
 * Send a Gmail notification to all admin emails.
 * @param {string[]} adminEmails
 * @param {object} opts  - { uploaderName, uploaderRole, sessionTitle, sessionNumber, originalName, approvalLink }
 */
async function notifyAdminsOfPendingUpload(adminEmails, opts) {
  const {
    uploaderName,
    uploaderRole,
    sessionTitle,
    sessionNumber,
    originalName,
    approvalLink,
  } = opts;

  const html = `
    <div style="font-family:Inter,sans-serif;background:#0B0D10;color:#F3F4F6;padding:32px;max-width:600px;margin:auto;">
      <h2 style="color:#10B981;margin:0 0 16px;">📂 New Material Pending Approval</h2>
      <p style="color:#9CA3AF;margin:0 0 24px;">A team lead has uploaded a material that requires your approval.</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px;color:#9CA3AF;width:140px;">Uploaded By</td><td style="padding:8px;color:#F3F4F6;">${uploaderName} <span style="color:#F59E0B;">(${uploaderRole})</span></td></tr>
        <tr style="background:#14181F;"><td style="padding:8px;color:#9CA3AF;">Session</td><td style="padding:8px;color:#F3F4F6;">#${sessionNumber} — ${sessionTitle}</td></tr>
        <tr><td style="padding:8px;color:#9CA3AF;">File</td><td style="padding:8px;color:#F3F4F6;">${originalName}</td></tr>
      </table>
      <div style="margin:24px 0;">
        <a href="${approvalLink}" style="background:#10B981;color:#000;padding:12px 24px;text-decoration:none;font-weight:600;display:inline-block;">Review in Approval Queue →</a>
      </div>
      <p style="color:#4B5563;font-size:12px;margin:0;">ConnectX Backend Committee Portal · This is an automated notification.</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"ConnectX Portal" <${process.env.GMAIL_USER}>`,
    to: adminEmails.join(', '),
    subject: `[ConnectX] Pending Approval: ${originalName} — Session #${sessionNumber}`,
    html,
  });
}

module.exports = { notifyAdminsOfPendingUpload };

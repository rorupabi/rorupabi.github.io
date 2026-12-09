const transporter = require('../config/mailer');

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 100, email: 150, subject: 150, message: 3000 };

const sendContactEmail = async (req, res) => {
  const { name, email, subject, message, website } = req.body || {};

  // Hidden "website" field is only filled in by bots: pretend it worked.
  if (website) return res.status(200).json({ success: true });

  const fields = { name, email, subject, message };
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (value.length > MAX[key]) {
      return res.status(400).json({ error: `${key} is too long.` });
    }
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: email,
      subject: `Portfolio contact: ${subject.replace(/[\r\n]+/g, ' ')}`,
      html: `
        <h3>New message from your portfolio</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error.message);
    res.status(500).json({ error: 'Could not send the message. Please email me directly.' });
  }
};

module.exports = { sendContactEmail };

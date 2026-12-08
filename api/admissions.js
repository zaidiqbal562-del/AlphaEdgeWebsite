import { timingSafeEqual } from 'node:crypto';
import mysql from 'mysql2/promise';
import nodemailer from 'nodemailer';

const resumeTypes = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

let pool;

function getPool() {
  const { MYSQL_URL, AIVEN_CA_CERT } = process.env;
  if (!MYSQL_URL || !AIVEN_CA_CERT) {
    throw new Error('Admissions database environment is not configured.');
  }

  if (!pool) {
    const databaseUrl = new URL(MYSQL_URL);

    pool = mysql.createPool({
      host: databaseUrl.hostname,
      port: Number(databaseUrl.port || 3306),
      user: decodeURIComponent(databaseUrl.username),
      password: decodeURIComponent(databaseUrl.password),
      database: decodeURIComponent(databaseUrl.pathname.slice(1)),
      ssl: {
        ca: AIVEN_CA_CERT.replace(/\\n/g, '\n'),
        rejectUnauthorized: true,
      },
      waitForConnections: true,
      connectionLimit: 3,
      connectTimeout: 5000,
    });
  }

  return pool;
}

function text(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function hasAdminAccess(req) {
  const expectedToken = process.env.ENQUIRIES_ADMIN_TOKEN;
  const authorization = req.headers.authorization;
  if (!expectedToken || typeof authorization !== 'string' || !authorization.startsWith('Bearer ')) {
    return false;
  }

  const provided = Buffer.from(authorization.slice(7));
  const expected = Buffer.from(expectedToken);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function sendApplicationAcknowledgement(application) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP environment variables are not configured.');
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: ['true', '1', 'yes'].includes(String(SMTP_SECURE).toLowerCase()),
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const fromName = process.env.SMTP_FROM_NAME || 'AlphaEdge Admissions';
  const fromAddress = process.env.SMTP_FROM || SMTP_USER;
  const safeName = escapeHtml(application.fullName);
  const safeProgramme = escapeHtml(application.programme);

  await transport.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to: application.email,
    subject: `Application received — ${application.programme}`,
    text: `Dear ${application.fullName},\n\nYour application has been received.\n\nThank you for applying to ${application.programme} at AlphaEdge. Our admissions team will review your details and contact you within 24 hours.\n\nProgramme selected: ${application.programme}\n\nIf you have any questions, contact us at info@alphaedge.net.in or +91 92057 75137.\n\nBest regards,\nAlphaEdge Admissions Team\n\n1F-CS-56, Ansal Plaza Mall, Sector-1,\nVaishali, Ghaziabad, Uttar Pradesh – 201010\nhttps://alphaedge.net.in`,
    html: `
      <!doctype html>
      <html lang="en">
        <body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
          <div style="display:none;font-size:1px;color:#f1f5f9;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">
            Your AlphaEdge application has been received. Our admissions team will be in touch within 24 hours.
          </div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f1f5f9" style="width:100%;background-color:#f1f5f9">
            <tr>
              <td align="center" style="padding:32px 14px">
                <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:620px;background-color:#ffffff;border:1px solid #e2e8f0;border-collapse:separate">
                  <tr>
                    <td align="center" bgcolor="#020817" style="padding:28px 24px;background-color:#020817">
                      <img src="https://alphaedge.net.in/logocroppedbgpxl.png" alt="AlphaEdge Quant and Financial Engineering Academy" width="230" style="display:block;width:230px;max-width:100%;height:auto;border:0">
                    </td>
                  </tr>
                  <tr>
                    <td height="4" bgcolor="#2dd4bf" style="height:4px;background-color:#2dd4bf;font-size:0;line-height:0">&nbsp;</td>
                  </tr>
                  <tr>
                    <td style="padding:34px 32px 12px">
                      <p style="margin:0 0 10px;color:#059669;font-size:12px;font-weight:bold;letter-spacing:1.5px;line-height:18px">APPLICATION CONFIRMATION</p>
                      <h1 style="margin:0 0 20px;color:#0f172a;font-size:26px;font-weight:700;line-height:32px">Your application is received</h1>
                      <p style="margin:0 0 14px;color:#334155;font-size:16px;line-height:25px">Dear ${safeName},</p>
                      <p style="margin:0 0 14px;color:#334155;font-size:16px;line-height:25px">Thank you for applying to AlphaEdge. We have received your application and our admissions team will review your details and contact you within 24 hours.</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:8px 32px 22px">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f0fdfa" style="width:100%;background-color:#f0fdfa;border-left:4px solid #10b981">
                        <tr>
                          <td style="padding:16px 18px">
                            <p style="margin:0 0 5px;color:#047857;font-size:11px;font-weight:bold;letter-spacing:1px;line-height:16px">PROGRAMME SELECTED</p>
                            <p style="margin:0;color:#0f172a;font-size:15px;font-weight:bold;line-height:23px">${safeProgramme}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 32px 30px">
                      <p style="margin:0 0 8px;color:#0f172a;font-size:15px;font-weight:bold;line-height:22px">What happens next</p>
                      <p style="margin:0;color:#475569;font-size:14px;line-height:22px">Our admissions team will be in touch within 24 hours. If you have any questions in the meantime, just reply to this email.</p>
                    </td>
                  </tr>
                  <tr>
                    <td bgcolor="#f8fafc" style="padding:22px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0">
                      <p style="margin:0 0 8px;color:#0f172a;font-size:14px;font-weight:bold;line-height:20px">AlphaEdge Admissions</p>
                      <p style="margin:0 0 8px;color:#64748b;font-size:13px;line-height:20px">1F-CS-56, Ansal Plaza Mall, Sector-1, Vaishali,<br>Ghaziabad, Uttar Pradesh 201010</p>
                      <p style="margin:0;color:#475569;font-size:13px;line-height:21px">
                        <a href="tel:+919205775137" style="color:#047857;text-decoration:none">+91 92057 75137</a>
                        &nbsp;&nbsp;|&nbsp;&nbsp;
                        <a href="mailto:info@alphaedge.net.in" style="color:#047857;text-decoration:none">info@alphaedge.net.in</a>
                      </p>
                    </td>
                  </tr>
                </table>
                <p style="margin:16px 0 0;color:#94a3b8;font-size:11px;line-height:17px">AlphaEdge | Quant and Financial Engineering Academy</p>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `,
  });
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasAdminAccess(req)) {
      return res.status(401).json({ error: 'Access denied.' });
    }

    try {
      const database = getPool();
      const resumeId = req.query?.resume;

      if (resumeId) {
        const id = Number(resumeId);
        if (!Number.isSafeInteger(id) || id < 1) {
          return res.status(400).json({ error: 'Invalid resume request.' });
        }

        const [rows] = await database.execute(
          `SELECT resume_filename, resume_mime_type, resume_data
           FROM admissions_applications
           WHERE id = ? LIMIT 1`,
          [id],
        );

        if (!rows.length || !rows[0].resume_data) {
          return res.status(404).json({ error: 'Resume not found.' });
        }

        const mimeType = resumeTypes.includes(rows[0].resume_mime_type)
          ? rows[0].resume_mime_type
          : 'application/octet-stream';
        const filename = String(rows[0].resume_filename || 'resume').replace(/[\r\n"]/g, '_');
        res.setHeader('Content-Type', mimeType);
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.setHeader('Cache-Control', 'private, no-store');
        return res.status(200).send(Buffer.from(rows[0].resume_data));
      }

      const [applications] = await database.execute(
        `SELECT id, full_name, email, phone, city, qualification, programme,
                resume_url, resume_filename, resume_mime_type, created_at
         FROM admissions_applications
         ORDER BY created_at DESC
         LIMIT 100`,
      );
      return res.status(200).json({ applications });
    } catch (error) {
      console.error('Admissions records could not be loaded:', error.message);
      const status = error.message.includes('environment is not configured') ? 503 : 500;
      return res.status(status).json({
        error: status === 503
          ? 'Enquiries access is not configured.'
          : 'Could not load enquiries.',
      });
    }
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid application data.' });
  }

  if (text(body.website, 200)) {
    return res.status(201).json({ success: true });
  }

  const application = {
    fullName: text(body.fullName, 120),
    email: text(body.email, 254).toLowerCase(),
    phone: text(body.phone, 30),
    city: text(body.city, 100),
    qualification: text(body.qualification, 150),
    programme: text(body.programme, 80),
  };
  const resumeUrl = text(body.resumeUrl, 1000);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.email);
  const validPhone = /^\+[1-9]\d{6,14}$/.test(application.phone);
  const requiredFields = Object.values(application).every(Boolean);
  let validResumeUrl = true;

  if (resumeUrl) {
    try {
      validResumeUrl = ['http:', 'https:'].includes(new URL(resumeUrl).protocol);
    } catch {
      validResumeUrl = false;
    }
  }

  if (!requiredFields || !validEmail || !validPhone || !validResumeUrl || body.consent !== true) {
    return res.status(400).json({ error: 'Check the required fields and consent, then try again.' });
  }

  let resumeBuffer = null;
  let resumeFilename = null;
  let resumeMimeType = null;

  if (body.resume) {
    const filename = text(body.resume.filename, 255);
    const mimeType = text(body.resume.mimeType, 100);
    const data = typeof body.resume.data === 'string' ? body.resume.data : '';

    if (!filename || !resumeTypes.includes(mimeType) || !/^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(data)) {
      return res.status(400).json({ error: 'The resume must be a valid PDF, DOC, or DOCX file.' });
    }

    resumeBuffer = Buffer.from(data, 'base64');
    if (resumeBuffer.length === 0 || resumeBuffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ error: 'Resume must be smaller than 5 MB.' });
    }

    resumeFilename = filename.replace(/[\r\n/"]/g, '_');
    resumeMimeType = mimeType;
  }

  try {
    const database = getPool();
    await database.execute(
      `INSERT INTO admissions_applications
        (full_name, email, phone, city, qualification, programme,
         resume_url, resume_filename, resume_mime_type, resume_data)
       VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)`,
      [
        application.fullName,
        application.email,
        application.phone,
        application.city,
        application.qualification,
        application.programme,
        resumeFilename,
        resumeMimeType,
        resumeBuffer,
      ],
    );

    let emailSent = false;
    try {
      await sendApplicationAcknowledgement(application);
      emailSent = true;
    } catch (mailError) {
      console.error('Admissions acknowledgement email could not be sent:', mailError.message);
    }

    return res.status(201).json({ success: true, emailSent });
  } catch (error) {
    console.error('Admissions application could not be saved:', error.message);
    const status = error.message.includes('environment is not configured') ? 503 : 500;
    return res.status(status).json({
      error: status === 503
        ? 'Admissions submissions are not configured yet. Please contact AlphaEdge.'
        : 'We could not save your application. Please try again later.',
    });
  }
}
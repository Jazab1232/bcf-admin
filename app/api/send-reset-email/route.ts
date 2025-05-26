import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const { email } = await req.json();

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Tojuco Support" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Reset Password - BCFP Software',
    html: `
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="center">
          <table width="600" cellpadding="20" cellspacing="0" border="0" style="background-color: #ffffff; border-radius: 8px;">
            <tr>
              <td align="left" style="border-bottom: 1px solid #dddddd;">
                <h2 style="margin: 0;">Reset Password for BCFP Software</h2>
              </td>
            </tr>
            <tr>
              <td align="left">
                <p><strong>Hello</strong></p>
                <p>
                  Looks like you need to reset your password for BCFP Software. Click the button below to reset your password or copy the link to a new browser window.
                </p>
                <p>
                  If you did not request this reset, you can ignore this message. This email link will be active for 15 minutes.
                </p>
                <table cellpadding="0" cellspacing="0" border="0" align="center">
                  <tr>
                    <td align="center" bgcolor="#2c7be5" style="border-radius: 6px;">
                      <a href="${process.env.FRONTEND_URL}/new-password"
                        style="display: inline-block; padding: 12px 24px; font-size: 16px; color: #ffffff; text-decoration: none; font-weight: bold;">
                        Reset Password Now
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin-top: 20px;">
                  Reset Link:<br />
                  <a href="${process.env.FRONTEND_URL}/new-password">
                    ${process.env.FRONTEND_URL}/new-password
                  </a>
                </p>
                <hr style="margin: 30px 0; border: none; border-top: 1px solid #dddddd;" />
                <p style="font-size: 12px; color: #888888;">
                  You received this email because you signed up on our website. This is an automated email. If you need to get in touch, email us at
                  <a href="mailto:support@bcfpsoftware.com">support@bcfpsoftware.com</a>.
                  <br />
                  <a href="#">Unsubscribe</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, message: 'Email sent successfully.' });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false, message: 'Failed to send email.' }, { status: 500 });
  }
}

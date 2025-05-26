import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { email } = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"BC Floor Plans Service" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Welcome: BC Floor Plans",
    html: `
   <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; padding: 30px; border-radius: 8px;">
            <tr>
              <td>
                <h2 style="margin-top: 0;">Welcome: BC Floor Plans</h2>
                <hr style="border: none; border-top: 1px solid #ddd;" />
                <p>Dear Taylor Tayburn,</p>
                <p>Thank you for purchasing from TOJUCO.<br />Your order details:</p>
                <p style="font-weight: bold;">
                  TEAM MEDIA CREATOR PORTAL - 5 User Seats - 5 item(s) - $145.40 CAD
                </p>
                <p>
                  The order invoice:
                  <a href="#" style="color: #007BFF; text-decoration: underline;">Download invoice</a>
                </p>
                <p>
                  You can start using your product(s) as soon as you wish, using the direct download links listed below:<br />
                  The associated license keys for your purchased product(s) are as follows:
                </p>
                <p>Licensed to: Taylor Tayburn</p>

                <p style="font-weight: bold;">
                  Login: ${email}<br />
                  Temporary Password to login: @h777yh#jj1
                </p>

                <p>
                  If you have any questions related to your purchased products, please contact TOJUCO directly at
                  <a href="mailto:support@tojuco.com" style="color: #007BFF;">support@tojuco.com</a>
                  or reach out to our team for any questions related to your order at: Support request and we will be happy to help you.
                </p>

                <p>Kind regards,<br />The Tojuco Customer Care Team</p>

                <p style="text-align: center; margin: 30px 0;">
                  <a
                    href="${process.env.FRONTEND_URL}/login-user"
                    style="background-color: #298eff; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block;"
                  >
                    Login In Now
                  </a>
                </p>

                <p>Your Link:<br />
                  <a href="http://www.tojuco.com/#id1123-2/activation-id773" style="color: #007BFF;">
                    http://www.tojuco.com/#id1123-2/activation-id773
                  </a>
                </p>

                <p style="font-size: 12px; color: #666;">
                  If you did not request this activation, you can ignore this email.
                </p>

                <hr style="border: none; border-top: 1px solid #ddd;" />

                <p style="font-size: 11px; color: #999;">
                  You received this email because you signed up on our website. This is an automated email. If you need to get in touch,
                  email us at support@bcfpsoftware.com
                  <a href="#" style="color: #007BFF;">unsubscribe</a>.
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
    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send email." },
      { status: 500 }
    );
  }
}

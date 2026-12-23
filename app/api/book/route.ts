import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// The email where the owner receives booking notifications
const OWNER_EMAIL = process.env.OWNER_EMAIL || "prasad22poojary@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      customerName,
      phone,
      email,
      vehicle,
      service,
      preferredDate,
      address,
      notes,
    } = body;

    // Basic validation
    if (!customerName || !phone || !email || !vehicle || !service || !preferredDate || !address) {
      return NextResponse.json(
        { success: false, message: "Missing required fields." },
        { status: 400 }
      );
    }

    // ── Email to OWNER (you get booking details) ──────────────────────
    const ownerHtml = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #faf9f6; border: 1px solid #e8e4dc;">
        <div style="background: #1a1a18; padding: 28px 32px;">
          <h1 style="margin: 0; color: #f5f0e8; font-size: 22px; font-style: italic; font-family: Georgia, serif;">
            New Booking Request
          </h1>
          <p style="margin: 6px 0 0; color: #a39e93; font-size: 13px;">Car Rat Protection Bangalore Website</p>
        </div>
        <div style="padding: 28px 32px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 15px; color: #1a1a18;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468; width: 140px;">Customer</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; font-weight: 600;">${customerName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc;">
                <a href="tel:${phone}" style="color: #1a1a18; text-decoration: none; font-weight: 600;">${phone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc;">
                <a href="mailto:${email}" style="color: #1a1a18;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Vehicle</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc;">${vehicle}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Service</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Preferred Date</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; font-weight: 600;">${preferredDate}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc; color: #7a7468;">Pickup Address</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e8e4dc;">${address}</td>
            </tr>
            ${notes ? `
            <tr>
              <td style="padding: 10px 0; color: #7a7468;">Notes</td>
              <td style="padding: 10px 0;">${notes}</td>
            </tr>
            ` : ""}
          </table>
        </div>
        <div style="background: #f0ede6; padding: 16px 32px; font-size: 12px; color: #7a7468;">
          Submitted from the Car Rat Protection Bangalore website · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Car Rat Protection Bangalore" <${process.env.GMAIL_USER || "prasad22poojary@gmail.com"}>`,
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `New Booking: ${customerName} — ${service}`,
      html: ownerHtml,
    });

    // ── Email to CUSTOMER (confirmation) ──────────────────────────────
    const customerHtml = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #faf9f6; border: 1px solid #e8e4dc;">
        <div style="background: #1a1a18; padding: 28px 32px;">
          <h1 style="margin: 0; color: #f5f0e8; font-size: 22px; font-style: italic; font-family: Georgia, serif;">
            Booking Confirmed
          </h1>
          <p style="margin: 6px 0 0; color: #a39e93; font-size: 13px;">Car Rat Protection Bangalore</p>
        </div>
        <div style="padding: 28px 32px;">
          <p style="font-size: 16px; color: #1a1a18; line-height: 1.6; margin: 0 0 20px;">
            Hi <strong>${customerName}</strong>,
          </p>
          <p style="font-size: 15px; color: #1a1a18; line-height: 1.7; margin: 0 0 24px;">
            Thank you for booking with Car Rat Protection Bangalore! We've received your request and here's a summary:
          </p>

          <div style="background: #f0ede6; border-radius: 4px; padding: 20px 24px; margin-bottom: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #1a1a18;">
              <tr>
                <td style="padding: 6px 0; color: #7a7468; width: 130px;">Service</td>
                <td style="padding: 6px 0; font-weight: 600;">${service}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #7a7468;">Vehicle</td>
                <td style="padding: 6px 0;">${vehicle}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #7a7468;">Preferred Date</td>
                <td style="padding: 6px 0; font-weight: 600;">${preferredDate}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #7a7468;">Pickup Address</td>
                <td style="padding: 6px 0;">${address}</td>
              </tr>
            </table>
          </div>

          <p style="font-size: 15px; color: #1a1a18; line-height: 1.7; margin: 0 0 8px;">
            <strong>What happens next?</strong>
          </p>
          <p style="font-size: 15px; color: #4a4a4a; line-height: 1.7; margin: 0 0 24px;">
            We'll call you shortly to confirm the exact date and time. The date you picked is a preference — we'll work out the timing on the call.
          </p>

          <p style="font-size: 15px; color: #4a4a4a; line-height: 1.7; margin: 0;">
            Need something urgent? Call us during operating hours:<br/>
            <a href="tel:08618345804" style="color: #c8a830; font-weight: 700; font-size: 18px; text-decoration: none;">086183 45804</a>
            <span style="color: #7a7468; font-size: 13px;"> — open 9 AM – 9 PM, 7 days a week</span>
          </p>
        </div>
        <div style="background: #1a1a18; padding: 20px 32px; text-align: center;">
          <p style="margin: 0; color: #a39e93; font-size: 12px;">
            Car Rat Protection Bangalore · Door-to-door service · West &amp; North-West Bengaluru
          </p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Car Rat Protection Bangalore" <${process.env.GMAIL_USER || "prasad22poojary@gmail.com"}>`,
      to: email,
      replyTo: OWNER_EMAIL,
      subject: "Your booking is confirmed — Car Rat Protection Bangalore",
      html: customerHtml,
    });

    return NextResponse.json({ success: true, message: "Booking submitted successfully." });
  } catch (error) {
    console.error("Booking email error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send booking. Please try again." },
      { status: 500 }
    );
  }
}

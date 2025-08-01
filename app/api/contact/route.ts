import { NextRequest, NextResponse } from "next/server";
import EmailService from "@/services/email.service";

export async function POST(req: NextRequest) {
  const { name, email, message, captcha } = await req.json();
  const mailService = new EmailService();

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${captcha}`;

  const captchaRes = await fetch(verificationUrl, { method: "POST" });
  const captchaData = await captchaRes.json();

  if (!captchaData.success || captchaData.score < 0.5) {
    return NextResponse.json(
      { message: "Failed CAPTCHA verification." },
      { status: 403 },
    );
  }

  const result = await mailService.send({
    from: process.env.MAIL_FROM_ADDRESS!,
    to: process.env.MAIL_TO_ADDRESS!,
    subject: "Contact formulier - Fleurjolie.nl - " + name,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message}</p>`,
  });

  //@ts-ignore
  if (result?.responseCode && result.responseCode !== 205) {
    return NextResponse.json(
      { message: "Failed to send email." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}

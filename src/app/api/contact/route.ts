import { NextResponse } from "next/server";
import { personalInfo } from "@/data/personal";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Name must be at least 2 characters." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Message must be at least 10 characters." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [personalInfo.contact.email],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          provider: "resend",
          message: "Your message has been delivered directly to Nischay's inbox.",
        });
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Email delivery service encountered an error. Please use direct email or mailto fallback.",
        },
        { status: 502 }
      );
    }
  }

  const emailjsServiceId = process.env.EMAILJS_SERVICE_ID;
  const emailjsTemplateId = process.env.EMAILJS_TEMPLATE_ID;
  const emailjsPublicKey = process.env.EMAILJS_PUBLIC_KEY;
  const emailjsPrivateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
    try {
      const emailjsRes = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsTemplateId,
            user_id: emailjsPublicKey,
            ...(emailjsPrivateKey ? { accessToken: emailjsPrivateKey } : {}),
            template_params: {
              name,
              from_name: name,
              email,
              from_email: email,
              reply_to: email,
              to_name: personalInfo.name,
              to_email: personalInfo.contact.email,
              message,
            },
          }),
        }
      );

      if (emailjsRes.ok) {
        return NextResponse.json({
          ok: true,
          provider: "emailjs",
          message: "Your message has been delivered directly to Nischay's inbox.",
        });
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "EmailJS service encountered an error. Please use direct email or mailto fallback.",
        },
        { status: 502 }
      );
    }
  }

  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3FormsKey) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `Portfolio Inquiry from ${name}`,
          message,
        }),
      });

      const w3Json = (await w3Res.json().catch(() => ({}))) as {
        success?: boolean;
      };

      if (w3Res.ok && w3Json.success) {
        return NextResponse.json({
          ok: true,
          provider: "web3forms",
          message: "Your message has been delivered directly to Nischay's inbox.",
        });
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Email delivery service encountered an error. Please use direct email or mailto fallback.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      configured: false,
      fallback: "mailto",
      error: "Server email transport is not configured yet. Opening your email client instead.",
    },
    { status: 501 }
  );
}


import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations/contact";
import { SERVICE_INTEREST_OPTIONS, SITE } from "@/lib/site-config";
import { clientIp, limits, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const read = await readJsonBody(request);
  if (read.response) return read.response;
  const { body } = read;

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { fullName, workEmail, phone, serviceInterest, projectBrief, company } =
    parsed.data;

  // Honeypot: real users never fill this field.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const ipWait = limits.contactByIp.consume(clientIp(request));
  if (ipWait) {
    return tooManyRequests(ipWait, "You've sent several inquiries already. Please try again later or email us directly.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || SITE.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "PS Collaborations Website <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "The inquiry service is temporarily unavailable. Please email us directly." },
      { status: 500 }
    );
  }

  const serviceLabel =
    SERVICE_INTEREST_OPTIONS.find((option) => option.value === serviceInterest)?.label ??
    serviceInterest;

  // Site-wide cap last, so rejected or misconfigured submissions don't use it up.
  const dailyWait = limits.emailsPerDay.consume("all");
  if (dailyWait) {
    console.warn("Daily email cap reached; contact submission refused.");
    return tooManyRequests(dailyWait, "We can't take more inquiries online today. Please email us directly.");
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: workEmail,
      subject: `New project inquiry: ${fullName} — ${serviceLabel}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Work Email:</strong> ${escapeHtml(workEmail)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Service Interest:</strong> ${escapeHtml(serviceLabel)}</p>
        <p><strong>Project Brief:</strong></p>
        <p>${escapeHtml(projectBrief).replace(/\n/g, "<br/>")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "We couldn't send your inquiry. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form submission failed:", err);
    return NextResponse.json(
      { error: "We couldn't send your inquiry. Please try again shortly." },
      { status: 500 }
    );
  }
}

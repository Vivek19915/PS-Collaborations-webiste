import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/http";
import { Resend } from "resend";
import { applicationFormSchema } from "@/lib/validations/application";
import { SITE } from "@/lib/site-config";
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

  const parsed = applicationFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { fullName, email, phone, roleTitle, resumeLink, coverNote, website } = parsed.data;

  // Honeypot: real users never fill this field.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const ipWait = limits.applyByIp.consume(clientIp(request));
  if (ipWait) {
    return tooManyRequests(ipWait, "You've sent several applications already. Please try again later or email your resume directly.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CAREERS_TO_EMAIL || process.env.CONTACT_TO_EMAIL || SITE.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "PS Collaborations Careers <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "The application service is temporarily unavailable. Please email your resume directly." },
      { status: 500 }
    );
  }

  // Site-wide cap last, so rejected or misconfigured submissions don't use it up.
  const dailyWait = limits.emailsPerDay.consume("all");
  if (dailyWait) {
    console.warn("Daily email cap reached; application submission refused.");
    return tooManyRequests(dailyWait, "We can't take more applications online today. Please email your resume directly.");
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `New application: ${roleTitle} — ${fullName}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Role:</strong> ${escapeHtml(roleTitle)}</p>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Resume Link:</strong> <a href="${escapeHtml(resumeLink)}">${escapeHtml(resumeLink)}</a></p>
        ${coverNote ? `<p><strong>Note:</strong></p><p>${escapeHtml(coverNote).replace(/\n/g, "<br/>")}</p>` : ""}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "We couldn't submit your application. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Application submission failed:", err);
    return NextResponse.json(
      { error: "We couldn't submit your application. Please try again shortly." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { applicationFormSchema } from "@/lib/validations/application";
import { SITE } from "@/lib/site-config";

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
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = applicationFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { fullName, email, phone, roleTitle, resumeLink, coverNote } = parsed.data;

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

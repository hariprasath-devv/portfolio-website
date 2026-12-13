import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots don't retry
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      (body as { website?: string }).website
    ) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, message: "Invalid form data." }, { status: 400 });
  }
  const { name, email, subject, message } = parsed.data;
  const to = process.env.CONTACT_EMAIL;

  try {
    if (process.env.RESEND_API_KEY && to) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to,
        replyTo: email,
        subject: `New message${subject ? `: ${subject}` : ""} — from ${name}`,
        html: `<p><strong>Name:</strong> ${escape(name)}</p><p><strong>Email:</strong> ${escape(email)}</p><p>${escape(message).replace(/\n/g, "<br/>")}</p>`,
      });
      if (error) throw new Error(error.message);
      return NextResponse.json({ ok: true });
    }

    if (process.env.FORMSPREE_FORM_ID) {
      const res = await fetch(`https://formspree.io/f/${process.env.FORMSPREE_FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error("Formspree request failed");
      return NextResponse.json({ ok: true });
    }

    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] No email provider configured. Message:", {
        name,
        email,
        subject,
        message,
      });
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, message: "Contact form is not configured yet." },
      { status: 503 },
    );
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json(
      { ok: false, message: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}

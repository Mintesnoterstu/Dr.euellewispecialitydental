import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  type?: "contact" | "book";
  name?: string;
  email?: string;
  phone?: string;
  branch?: string;
  message?: string;
  date?: string;
  time?: string;
  service?: string;
  notes?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const {
      type = "contact",
      name,
      email,
      phone,
      branch,
      message,
      date,
      time,
      service,
      notes,
    } = body;

    if (!name?.trim() || !email?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
    }

    if (type === "contact" && !message?.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    if (type === "book" && (!branch || !date || !time || !service)) {
      return NextResponse.json(
        { error: "Branch, date, time, and service are required for booking." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "hello@lewispecialitydental.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Lewi Speciality Dental <onboarding@resend.dev>";

    const subject =
      type === "book"
        ? `New Appointment Request — ${name}`
        : `New Contact Message — ${name}`;

    const html = `
      <h2>${type === "book" ? "Appointment Request" : "Contact Form"}</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Branch:</strong> ${branch || "Not specified"}</p>
      ${service ? `<p><strong>Service:</strong> ${service}</p>` : ""}
      ${date ? `<p><strong>Preferred Date:</strong> ${date}</p>` : ""}
      ${time ? `<p><strong>Preferred Time:</strong> ${time}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${(message || notes || "").replace(/\n/g, "<br/>")}</p>
    `;

    if (!apiKey) {
      console.log("[form-submission-dev-mode]", { type, name, email, phone, branch, service, date, time, message: message || notes });
      return NextResponse.json({
        success: true,
        message:
          "Form received (dev mode — set RESEND_API_KEY to send real emails).",
      });
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Unable to send email right now. Please call the clinic." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unexpected server error. Please try again." },
      { status: 500 }
    );
  }
}

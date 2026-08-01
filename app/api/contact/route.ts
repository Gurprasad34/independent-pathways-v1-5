import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendNotification } from "@/lib/email";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().max(3000).optional().or(z.literal("")),
});

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

export async function POST(req: Request) {
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Please check the form fields.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const row = await prisma.contactSubmission.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        service: null,
        message: parsed.data.message || null,
      },
    });

    try {
      await sendNotification(
        `New client inquiry from ${row.name}`,
        `<h2>New Client Inquiry</h2>
         <p><strong>Name:</strong> ${escapeHtml(row.name)}</p>
         <p><strong>Email:</strong> ${escapeHtml(row.email)}</p>
         <p><strong>Phone:</strong> ${escapeHtml(row.phone || "Not provided")}</p>
         <p><strong>Message:</strong> ${escapeHtml(row.message || "No message provided")}</p>`,
      );
    } catch (emailError) {
      console.error("Contact notification email failed:", emailError);
    }

    return NextResponse.json({
      message: "Thank you! Your information has been received. Our team will contact you shortly.",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "The form could not be submitted. Please try again." }, { status: 500 });
  }
}

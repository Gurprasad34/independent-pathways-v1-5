import { Resend } from "resend";

export async function sendNotification(subject: string, html: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFICATION_EMAIL;

  if (!key || !to) {
    console.warn("Email notification skipped because RESEND_API_KEY or NOTIFICATION_EMAIL is missing.");
    return { skipped: true };
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM || "MSG Home Services <onboarding@resend.dev>",
    to,
    subject,
    html,
  });

  if (error) throw new Error(error.message);
  return { skipped: false };
}

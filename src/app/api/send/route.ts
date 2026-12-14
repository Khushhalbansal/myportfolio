import { EmailTemplate } from "@/components/email-template";
import { getPortfolioContent, saveContactMessage } from "@/lib/blob-store";
import { Resend } from "resend";
import { z } from "zod";

export const dynamic = "force-dynamic";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name (min 2 chars)."),
  email: z.string().trim().email({ message: "Please enter a valid email address." }),
  message: z.string().trim().min(3, "Please enter a message (min 3 chars)."),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid form data.";
      return Response.json({ error: firstIssue }, { status: 400 });
    }

    const { fullName, email, message } = parsed.data;
    const content = await getPortfolioContent();
    const recipientEmail =
      process.env.RESEND_TO_EMAIL || content.profile.email;

    let emailSent = false;
    let emailNote: string | undefined;

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && resendKey !== "re_dummy_key") {
      try {
        const resend = new Resend(resendKey);
        const fromAddress =
          process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
        const { error: resendError } = await resend.emails.send({
          from: fromAddress,
          to: [recipientEmail],
          replyTo: email,
          subject: `Portfolio contact from ${fullName}`,
          react: EmailTemplate({ fullName, email, message }),
        });
        if (resendError) {
          emailNote = resendError.message || "Resend returned an error";
        } else {
          emailSent = true;
        }
      } catch (err) {
        emailNote = err instanceof Error ? err.message : "Failed to send via Resend";
      }
    } else {
      emailNote = "RESEND_API_KEY not configured (saved to admin inbox)";
    }

    const saved = await saveContactMessage({
      fullName,
      email,
      message,
      emailSent,
      emailNote,
    });

    return Response.json({ ok: true, id: saved.id, emailSent });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return Response.json(
      { error: "Unable to send message right now. Please try again." },
      { status: 500 }
    );
  }
}

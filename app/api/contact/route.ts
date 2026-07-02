import { z } from "zod";
import { ContactEmail } from "@/lib/email-templates/contact-email";
import { getResend, isEmailConfigured } from "@/lib/resend";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (!isEmailConfigured()) {
    return Response.json(
      {
        ok: true,
        stub: true,
        message: "Email service not configured. Submission accepted as stub.",
      },
      { status: 200 },
    );
  }

  // SDK instanciado DENTRO da função, após env guards (regra do projeto)
  const resend = getResend();
  const toEmail = process.env.CONTACT_EMAIL!;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL ?? "M2CR Studio <noreply@m2crstudio.com.br>";

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: parsed.data.email,
      subject: `[Contato] ${parsed.data.subject}`,
      react: ContactEmail(parsed.data),
    });

    if (error) {
      return Response.json({ ok: false, error }, { status: 500 });
    }
    return Response.json({ ok: true, id: data?.id });
  } catch (err) {
    return Response.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

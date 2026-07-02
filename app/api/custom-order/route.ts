import { z } from "zod";
import { CustomOrderEmail } from "@/lib/email-templates/custom-order-email";
import { getResend, isEmailConfigured } from "@/lib/resend";

const orderSchema = z.object({
  type: z.enum(["toy", "cutter"]),
  projectName: z.string().min(1).max(120),
  size: z.string().min(1).max(60),
  notes: z.string().max(2000).optional().default(""),
  hasFile: z.boolean().optional().default(false),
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

  const parsed = orderSchema.safeParse(body);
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
      subject: `[Pedido Personalizado] ${parsed.data.projectName}`,
      react: CustomOrderEmail(parsed.data),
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

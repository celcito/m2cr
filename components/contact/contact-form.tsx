"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.email("E-mail inválido"),
  subject: z.string().min(3, "Assunto muito curto"),
  message: z.string().min(10, "Mensagem muito curta (mínimo 10 caracteres)"),
});

type ContactInput = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        toast.success("Mensagem enviada! Retornaremos em até 24h.");
        reset();
      } else {
        toast.error(json.error ?? "Erro ao enviar mensagem");
      }
    } catch {
      toast.error("Erro de rede. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "bg-surface-container-lowest border-grid-line focus:border-primary focus:ring-primary w-full rounded-lg border px-4 py-2 text-body-md outline-none transition-all focus:ring-1";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <div>
        <label
          htmlFor="contact-name"
          className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
        >
          Nome
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          {...register("name")}
          className={fieldClass}
        />
        {errors.name && (
          <p className="text-label-sm text-error mt-1">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
        >
          E-mail
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          {...register("email")}
          className={fieldClass}
        />
        {errors.email && (
          <p className="text-label-sm text-error mt-1">{errors.email.message}</p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-subject"
          className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
        >
          Assunto
        </label>
        <input
          id="contact-subject"
          type="text"
          {...register("subject")}
          className={fieldClass}
        />
        {errors.subject && (
          <p className="text-label-sm text-error mt-1">
            {errors.subject.message}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="text-label-sm text-on-surface-variant mb-1 block font-semibold"
        >
          Mensagem
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register("message")}
          className={`${fieldClass} min-h-[120px]`}
        />
        {errors.message && (
          <p className="text-label-sm text-error mt-1">
            {errors.message.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary brand-glow-hover w-full"
      >
        {submitting ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}

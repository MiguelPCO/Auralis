// components/sections/ContactForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Mínimo 2 caracteres"),
  email: z.string().email("Email inválido"),
  subject: z.string().min(3, "Mínimo 3 caracteres"),
  message: z.string().min(20, "Mínimo 20 caracteres"),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors";

const labelClass =
  "block text-xs uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-2";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Response not ok");
      }

      toast.success("Mensaje enviado");
      reset();
    } catch {
      toast.error("Error al enviar");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Nombre */}
      <div>
        <label htmlFor="contact-name" className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
          Nombre
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          className={inputClass}
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          className={inputClass}
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Asunto */}
      <div>
        <label htmlFor="contact-subject" className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
          Asunto
        </label>
        <input
          id="contact-subject"
          type="text"
          className={inputClass}
          {...register("subject")}
        />
        {errors.subject && (
          <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label htmlFor="contact-message" className={labelClass} style={{ fontFamily: "var(--font-mono)" }}>
          Mensaje
        </label>
        <textarea
          id="contact-message"
          rows={6}
          className={inputClass + " resize-none"}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] text-sm font-medium transition-colors duration-200 hover:bg-[#e8b85a] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin w-4 h-4 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            Enviando…
          </>
        ) : (
          "Enviar mensaje"
        )}
      </button>
    </form>
  );
}

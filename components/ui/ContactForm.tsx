// components/ui/ContactForm.tsx
"use client";

import { useState, type FormEvent } from "react";

const SUBJECTS = [
  "Consulta sobre colecciones",
  "Presupuesto / proyecto a medida",
  "Proyecto contract / interiorismo",
  "Estado de un pedido",
  "Garantía / soporte técnico",
  "Prensa / colaboraciones",
  "Otro",
] as const;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate send — wire to real endpoint when ready
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] p-10 text-center">
        <p
          className="text-3xl mb-3"
          style={{ color: "var(--color-supernova-gold)" }}
        >
          ✓
        </p>
        <h3 className="font-editorial text-2xl font-light text-[var(--color-star-white)] mb-2">
          Mensaje enviado.
        </h3>
        <p className="text-sm text-[var(--color-lunar-silver)]">
          Te responderemos en menos de 24 h en días laborables.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span
            className="text-[10px] uppercase tracking-[0.2em] opacity-60"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
          >
            Nombre
          </span>
          <input
            type="text"
            required
            placeholder="Tu nombre"
            className="w-full bg-[var(--color-observatory-navy)] border border-white/[0.14] rounded-xl px-4 py-3 text-sm text-[var(--color-star-white)] placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-40 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span
            className="text-[10px] uppercase tracking-[0.2em] opacity-60"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
          >
            Email
          </span>
          <input
            type="email"
            required
            placeholder="tu@email.com"
            className="w-full bg-[var(--color-observatory-navy)] border border-white/[0.14] rounded-xl px-4 py-3 text-sm text-[var(--color-star-white)] placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-40 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200"
          />
        </label>
      </div>

      {/* Subject */}
      <label className="flex flex-col gap-1.5">
        <span
          className="text-[10px] uppercase tracking-[0.2em] opacity-60"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
        >
          Asunto
        </span>
        <select
          required
          className="w-full bg-[var(--color-observatory-navy)] border border-white/[0.14] rounded-xl px-4 py-3 text-sm text-[var(--color-lunar-silver)] focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200 cursor-pointer"
        >
          <option value="">Selecciona un asunto...</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      {/* Message */}
      <label className="flex flex-col gap-1.5">
        <span
          className="text-[10px] uppercase tracking-[0.2em] opacity-60"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
        >
          Mensaje
        </span>
        <textarea
          required
          rows={5}
          placeholder="Cuéntanos qué tienes en mente..."
          className="w-full bg-[var(--color-observatory-navy)] border border-white/[0.14] rounded-xl px-4 py-3 text-sm text-[var(--color-star-white)] placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-40 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors duration-200 resize-none"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium text-sm hover:bg-[#e8b85a] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {loading ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}

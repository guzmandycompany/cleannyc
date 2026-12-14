"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    // Anti-spam: bots fill this hidden field, people don't
    if (form.get("website")) return;

    setStatus("sending");
    const clienteId = crypto.randomUUID();

    const { error: e1 } = await supabase.from("clientes").insert({
      id: clienteId,
      nombre: form.get("name"),
      telefono: form.get("phone"),
      email: form.get("email"),
      zona: form.get("area"),
      origen: "website",
    });
    if (e1) return setStatus("error");

    const { error: e2 } = await supabase.from("cotizaciones").insert({
      cliente_id: clienteId,
      descripcion: `[${form.get("service")}] ${form.get("details")}`,
      estado: "borrador",
    });
    setStatus(e2 ? "error" : "done");
  }

  if (status === "done") {
    return (
      <div className="rounded-lg bg-[#F1F1F1] p-6 text-center text-[#1D446C]">
        <p className="text-xl font-semibold">Thank you!</p>
        <p className="mt-2">We received your request and will contact you shortly.</p>
      </div>
    );
  }

  const field = "w-full rounded border border-[#1D446C]/30 bg-white p-3 text-[#1D446C]";

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-lg bg-[#F1F1F1] p-5">
      <input name="name" required placeholder="Your name" className={field} />
      <input name="phone" required type="tel" placeholder="Phone" className={field} />
      <input name="email" type="email" placeholder="Email (optional)" className={field} />
      <select name="service" required className={field} defaultValue="">
        <option value="" disabled>Select a service</option>
        <option value="Custom woodwork">Custom closets &amp; woodwork</option>
        <option value="Apartment cleaning">Apartment cleaning</option>
        <option value="Both">Both</option>
      </select>
      <input name="area" placeholder="Neighborhood (e.g. Brooklyn)" className={field} />
      <textarea name="details" rows={4} required
        placeholder="Tell us what you need (measurements, apartment size, etc.)"
        className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <button
        disabled={status === "sending"}
        className="w-full rounded bg-[#1D446C] p-3 font-semibold text-[#F1F1F1] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Request a quote"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong. Please call us at (929) 676-2553.
        </p>
      )}
    </form>
  );
}
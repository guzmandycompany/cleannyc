"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Cliente = { id: string; nombre: string };
type Cotizacion = {
  id: string;
  descripcion: string | null;
  medidas: string | null;
  materiales: string | null;
  total: number | null;
  estado: string;
  clientes: { nombre: string } | null;
};

const ESTADOS = ["borrador", "enviada", "aceptada", "rechazada"];

export default function Cotizaciones() {
  const router = useRouter();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [clienteId, setClienteId] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [medidas, setMedidas] = useState("");
  const [materiales, setMateriales] = useState("");
  const [total, setTotal] = useState("");

  async function cargar() {
    const { data: cl } = await supabase
      .from("clientes")
      .select("id, nombre")
      .order("nombre");
    setClientes(cl ?? []);

    const { data: co } = await supabase
      .from("cotizaciones")
      .select("*, clientes(nombre)")
      .order("creado_en", { ascending: false });
    setCotizaciones((co as unknown as Cotizacion[]) ?? []);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.push("/login");
      else cargar();
    });
  }, []);

  async function agregar(e: React.FormEvent) {
    e.preventDefault();
    if (!clienteId) return alert("Elige un cliente");
    await supabase.from("cotizaciones").insert({
      cliente_id: clienteId,
      descripcion,
      medidas,
      materiales,
      total: total ? Number(total) : null,
    });
    setDescripcion(""); setMedidas(""); setMateriales(""); setTotal("");
    cargar();
  }

  async function cambiarEstado(id: string, estado: string) {
    await supabase.from("cotizaciones").update({ estado }).eq("id", id);
    cargar();
  }

  async function eliminar(id: string) {
    if (!confirm("¿Eliminar esta cotización?")) return;
    await supabase.from("cotizaciones").delete().eq("id", id);
    cargar();
  }

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Cotizaciones</h1>
        <Link href="/clientes" className="text-sm underline">← Clientes</Link>
      </div>

      <form onSubmit={agregar} className="grid grid-cols-2 gap-2">
        <select className="border rounded p-2 col-span-2" value={clienteId}
          onChange={(e) => setClienteId(e.target.value)} required>
          <option value="">Selecciona un cliente</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
        <textarea className="border rounded p-2 col-span-2" placeholder="Descripción del trabajo"
          value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
        <input className="border rounded p-2" placeholder="Medidas (ej. 8ft x 2ft)"
          value={medidas} onChange={(e) => setMedidas(e.target.value)} />
        <input className="border rounded p-2" placeholder="Materiales"
          value={materiales} onChange={(e) => setMateriales(e.target.value)} />
        <input className="border rounded p-2 col-span-2" type="number" step="0.01"
          placeholder="Total en USD" value={total} onChange={(e) => setTotal(e.target.value)} />
        <button className="bg-black text-white rounded p-2 col-span-2">Crear cotización</button>
      </form>

      <ul className="space-y-2">
        {cotizaciones.map((c) => (
          <li key={c.id} className="border rounded p-3 space-y-2">
            <div className="flex justify-between">
              <p className="font-medium">{c.clientes?.nombre ?? "Sin cliente"}</p>
              <p className="font-medium">{c.total != null ? `$${c.total}` : "—"}</p>
            </div>
            <p className="text-sm text-gray-600">{c.descripcion}</p>
            <p className="text-xs text-gray-500">
              {[c.medidas, c.materiales].filter(Boolean).join(" · ")}
            </p>
            <div className="flex justify-between items-center">
              <select className="border rounded p-1 text-sm" value={c.estado}
                onChange={(e) => cambiarEstado(c.id, e.target.value)}>
                {ESTADOS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <button onClick={() => eliminar(c.id)} className="text-red-600 text-sm">
                Eliminar
              </button>
            </div>
          </li>
        ))}
        {cotizaciones.length === 0 && <p className="text-gray-500">Aún no hay cotizaciones.</p>}
      </ul>
    </main>
  );
}
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Cliente = {
  id: string;
  nombre: string;
  telefono: string | null;
  email: string | null;
  zona: string | null;
};

export default function Clientes() {
  const router = useRouter();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [zona, setZona] = useState("");

  async function cargar() {
    const { data } = await supabase
      .from("clientes")
      .select("*")
      .order("creado_en", { ascending: false });
    setClientes(data ?? []);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.push("/login");
      else cargar();
    });
  }, []);

  async function agregar(e: React.FormEvent) {
    e.preventDefault();
    await supabase.from("clientes").insert({ nombre, telefono, email, zona });
    setNombre(""); setTelefono(""); setEmail(""); setZona("");
    cargar();
  }

  async function eliminar(id: string) {
    if (!confirm("¿Eliminar este cliente?")) return;
    await supabase.from("clientes").delete().eq("id", id);
    cargar();
  }

  async function salir() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex gap-4 items-center">
  <Link href="/cotizaciones" className="text-sm underline">Cotizaciones →</Link>
  <button onClick={salir} className="text-sm underline">Salir</button>
</div>

      <form onSubmit={agregar} className="grid grid-cols-2 gap-2">
        <input className="border rounded p-2 col-span-2" placeholder="Nombre"
          value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <input className="border rounded p-2" placeholder="Teléfono"
          value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        <input className="border rounded p-2" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="border rounded p-2 col-span-2" placeholder="Zona (ej. Brooklyn)"
          value={zona} onChange={(e) => setZona(e.target.value)} />
        <button className="bg-black text-white rounded p-2 col-span-2">Agregar cliente</button>
      </form>

      <ul className="space-y-2">
        {clientes.map((c) => (
          <li key={c.id} className="border rounded p-3 flex justify-between items-center">
            <div>
              <p className="font-medium">{c.nombre}</p>
              <p className="text-sm text-gray-600">
                {[c.telefono, c.email, c.zona].filter(Boolean).join(" · ")}
              </p>
            </div>
            <button onClick={() => eliminar(c.id)} className="text-red-600 text-sm">
              Eliminar
            </button>
          </li>
        ))}
        {clientes.length === 0 && <p className="text-gray-500">Aún no hay clientes.</p>}
      </ul>
    </main>
  );
}
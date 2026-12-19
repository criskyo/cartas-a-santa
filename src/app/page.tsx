"use client";

import { useEffect, useState } from "react";
import BuzonPostal, { type PestanaBuzon } from "@/components/BuzonPostal";
import CartaForm from "@/components/CartaForm";
import NieveFondo from "@/components/NieveFondo";
import type { CartaInput, CartaReciente } from "@/lib/santa";

function ArcReactorIcon({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`arc-reactor-glow relative flex shrink-0 items-center justify-center rounded-full border-2 border-[#67e8f9] bg-[#0c1a24] ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full p-1">
        <circle
          cx="32"
          cy="32"
          r="26"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <polygon
          points="32,14 48,43 16,43"
          fill="rgba(103, 232, 249, 0.25)"
          stroke="#cffafe"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="34" r="6" fill="#ecfeff" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [cartaActual, setCartaActual] = useState<CartaReciente | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoEnvio, setCargandoEnvio] = useState(false);
  const [cargandoLista, setCargandoLista] = useState(true);
  const [errorServidor, setErrorServidor] = useState<string | null>(null);

  async function cargarCartasRecientes() {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaReciente[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Si falla la carga inicial, mantenemos el estado vacío sin bloquear la UI.
    } finally {
      setCargandoLista(false);
    }
  }

  useEffect(() => {
    void cargarCartasRecientes();
  }, []);

  async function manejarEnvio(datos: CartaInput): Promise<boolean> {
    setCargandoEnvio(true);
    setErrorServidor(null);
    setPestanaActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });

      const data = (await res.json()) as {
        respuesta?: string;
        id?: string;
        createdAt?: string;
        saved?: boolean;
        error?: string;
      };

      if (!res.ok || !data.respuesta) {
        setErrorServidor(
          data.error ?? "No pudimos enviar tu carta en este momento."
        );
        return false;
      }

      const nuevaCarta: CartaReciente = {
        id: data.id ?? crypto.randomUUID(),
        nombre: datos.nombre,
        ciudad: datos.ciudad,
        carta: datos.carta,
        respuesta: data.respuesta,
        createdAt: data.createdAt ?? new Date().toISOString(),
      };

      setCartaActual(nuevaCarta);
      setCartasRecientes((prev) => [nuevaCarta, ...prev].slice(0, 20));
      if (data.saved) {
        void cargarCartasRecientes();
      }
      return true;
    } catch {
      setErrorServidor(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
      return false;
    } finally {
      setCargandoEnvio(false);
    }
  }

  function manejarCambiarPestana(pestana: PestanaBuzon) {
    setPestanaActiva(pestana);
    if (pestana === "recientes") {
      void cargarCartasRecientes();
    }
  }

  function manejarSeleccionarCarta(carta: CartaReciente) {
    setCartaActual(carta);
    setPestanaActiva("postal");
  }

  return (
    <div className="iron-armor-bg relative min-h-screen">
      <NieveFondo />

      <header className="relative z-10 border-b-2 border-[#fbbf24]/80 bg-gradient-to-r from-[#5c0b0e] via-[#8f1419] to-[#111827] text-slate-50 shadow-[0_8px_30px_rgba(0,0,0,0.55)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <ArcReactorIcon className="h-12 w-12" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#fde047]">
                Stark-Post · División Polo Norte
              </p>
              <h1 className="font-festive mt-1 text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
                Santa Iron Man
              </h1>
              <p className="text-xs text-slate-200/90">
                La Correspondencia de Santa · Blindaje Navideño
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/60 bg-[#0b1720]/85 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#a5f3fc] shadow-[0_0_16px_rgba(34,211,238,0.25)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]"
            />
            <span>Mark XXV · Online</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <CartaForm
              cargando={cargandoEnvio}
              errorServidor={errorServidor}
              onEnviar={manejarEnvio}
            />
          </div>

          <div className="lg:col-span-7">
            <BuzonPostal
              pestanaActiva={pestanaActiva}
              onCambiarPestana={manejarCambiarPestana}
              cartaActual={cartaActual}
              cartasRecientes={cartasRecientes}
              cargandoEnvio={cargandoEnvio}
              cargandoLista={cargandoLista}
              onSeleccionarCarta={manejarSeleccionarCarta}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

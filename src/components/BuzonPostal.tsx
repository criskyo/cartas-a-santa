"use client";

import type { CartaReciente } from "@/lib/santa";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  cartaActual: CartaReciente | null;
  cartasRecientes: CartaReciente[];
  cargandoEnvio: boolean;
  cargandoLista: boolean;
  onSeleccionarCarta: (carta: CartaReciente) => void;
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function BuzonPostal({
  pestanaActiva,
  onCambiarPestana,
  cartaActual,
  cartasRecientes,
  cargandoEnvio,
  cargandoLista,
  onSeleccionarCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="armor-panel flex flex-col rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-4 border-b border-[#fbbf24]/25 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="titulo-buzon"
            className="font-festive text-xl font-bold tracking-wide text-[#fbbf24] sm:text-2xl"
          >
            Buzón Blindado
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Transmisiones oficiales desde la armadura del Polo Norte.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Secciones del buzón"
          className="inline-flex rounded-lg border border-[#fbbf24]/35 bg-[#0b0e15] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              pestanaActiva === "postal"
                ? "bg-[#b91c1c] text-[#fef3c7] shadow-[0_0_12px_rgba(185,28,28,0.5)]"
                : "text-slate-300 hover:text-[#fbbf24]"
            }`}
          >
            Postal de Santa
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              pestanaActiva === "recientes"
                ? "bg-[#b91c1c] text-[#fef3c7] shadow-[0_0_12px_rgba(185,28,28,0.5)]"
                : "text-slate-300 hover:text-[#fbbf24]"
            }`}
          >
            Cartas recientes ({cartasRecientes.length})
          </button>
        </div>
      </div>

      {cargandoEnvio ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#22d3ee]/50 bg-[#0b1320]/80 p-8 text-center"
        >
          <div className="arc-reactor-glow mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#67e8f9] bg-[#082032]">
            <div className="h-7 w-7 rounded-full bg-[#cffafe] shadow-[0_0_18px_#22d3ee]" />
          </div>
          <p className="font-festive text-lg font-bold tracking-wide text-[#67e8f9]">
            Los elfos están entregando tu carta...
          </p>
          <p className="mt-2 max-w-xs text-sm text-slate-300">
            Calibrando el reactor Arc y sellando tu postal en la base Stark
            del Polo Norte.
          </p>
        </div>
      ) : pestanaActiva === "postal" ? (
        cartaActual ? (
          <article className="postcard-border rounded-xl">
            <div className="rounded-lg border border-[#fbbf24]/45 bg-gradient-to-br from-[#171214] via-[#121620] to-[#0f1722] p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#fbbf24]/30 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fbbf24]">
                    Transmisión Postal · Correo Aéreo
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#67e8f9]">
                    Para: {cartaActual.nombre} · {cartaActual.ciudad}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatearFecha(cartaActual.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#22d3ee]/65 text-center text-[8px] font-bold uppercase leading-tight tracking-wider text-[#67e8f9] -rotate-12 sm:flex"
                  >
                    <span>Polo</span>
                    <span>Norte</span>
                    <span className="text-[7px] text-[#fbbf24]">MARK XXV</span>
                  </div>

                  <div className="stamp-perforated flex flex-col items-center rounded-sm px-3 py-2 text-center rotate-2">
                    <span className="text-xl leading-none">🎅</span>
                    <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#fbbf24]">
                      Stark Post
                    </span>
                    <span className="text-[9px] font-bold text-[#67e8f9]">
                      Sello Oficial
                    </span>
                  </div>
                </div>
              </div>

              <div className="font-handwriting whitespace-pre-line text-xl leading-[1.6] text-slate-100 sm:text-2xl">
                {cartaActual.respuesta}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#fbbf24]/35 pt-4">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#67e8f9]/85">
                  Arc Reactor Verificado · Polo Norte
                </span>
                <p className="font-handwriting text-2xl font-bold text-[#fbbf24] sm:text-3xl">
                  Santa Claus, Polo Norte
                </p>
              </div>

              {cartaActual.carta && (
                <details className="mt-5 rounded-lg border border-[#fbbf24]/25 bg-[#0b0e15]/80 p-3.5">
                  <summary className="cursor-pointer text-xs font-bold uppercase tracking-wide text-[#fde68a]">
                    Ver tu carta enviada
                  </summary>
                  <p className="mt-2 whitespace-pre-line text-sm text-slate-300">
                    {cartaActual.carta}
                  </p>
                </details>
              )}
            </div>
          </article>
        ) : (
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#fbbf24]/35 bg-[#0b0f17]/75 p-8 text-center">
            <div className="arc-reactor-glow mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#67e8f9] bg-[#082032] text-2xl">
              ⚡
            </div>
            <h3 className="font-festive text-lg font-bold tracking-wide text-[#fbbf24]">
              Sistema en espera
            </h3>
            <p className="mt-2 max-w-sm text-sm text-slate-300">
              Completa el formulario de la izquierda y envía tu carta para
              recibir aquí tu postal firmada por Santa Iron Man.
            </p>
          </div>
        )
      ) : cargandoLista ? (
        <div className="flex min-h-[340px] items-center justify-center text-sm font-medium text-[#67e8f9]">
          Cargando cartas recientes...
        </div>
      ) : cartasRecientes.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-[#fbbf24]/35 bg-[#0b0f17]/75 p-8 text-center">
          <div className="mb-3 text-4xl" aria-hidden="true">
            🛡️
          </div>
          <h3 className="font-festive text-lg font-bold tracking-wide text-[#fbbf24]">
            Aún no hay registros
          </h3>
          <p className="mt-2 max-w-sm text-sm text-slate-300">
            ¡Sé la primera persona en enviar una transmisión al Polo Norte hoy!
          </p>
        </div>
      ) : (
        <ul className="max-h-[480px] space-y-3 overflow-y-auto pr-1">
          {cartasRecientes.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-[#fbbf24]/25 bg-[#0c1018]/90 p-4 transition hover:border-[#22d3ee]/60 hover:bg-[#131926]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-[#fbbf24]">
                    {item.nombre}
                  </span>
                  <span className="mx-1.5 text-slate-500">·</span>
                  <span className="text-sm font-semibold text-[#67e8f9]">
                    {item.ciudad}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  {formatearFecha(item.createdAt)}
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm text-slate-200">
                “{item.respuesta}”
              </p>

              <button
                type="button"
                onClick={() => onSeleccionarCarta(item)}
                className="mt-3 cursor-pointer text-xs font-bold uppercase tracking-wider text-[#f87171] hover:text-[#fbbf24] hover:underline"
              >
                Leer postal de Santa →
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

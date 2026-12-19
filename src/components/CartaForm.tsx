"use client";

import { useState, type FormEvent } from "react";
import { MAX_CARTA_LENGTH, type CartaInput } from "@/lib/santa";

interface CartaFormProps {
  cargando: boolean;
  errorServidor: string | null;
  onEnviar: (datos: CartaInput) => Promise<boolean>;
}

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Feliz Navidad en familia",
    texto:
      "Querido Santa, este año solo quiero pedir mucha salud, risas y momentos inolvidables junto a toda mi familia alrededor del árbol.",
  },
  {
    etiqueta: "Cómo está Rodolfo",
    texto:
      "¡Hola Santa! Quería saber cómo se encuentra Rodolfo y si los elfos ya terminaron de preparar el trineo. ¡Prometo dejar galletas!",
  },
  {
    etiqueta: "Agradecer por este año",
    texto:
      "Querido Santa, te escribo para darte las gracias por todas las cosas buenas que viví este año y desearte un viaje seguro en Nochebuena.",
  },
  {
    etiqueta: "Nieve y chocolate",
    texto:
      "Hola Santa, ojalá esta Navidad venga acompañada de noches tranquilas, chocolate caliente y mucha magia para todos en mi ciudad.",
  },
];

export default function CartaForm({
  cargando,
  errorServidor,
  onEnviar,
}: CartaFormProps) {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;
  const errorVisible = errorLocal ?? errorServidor;

  async function manejarSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorLocal(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorLocal(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setErrorLocal(
        `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    const exito = await onEnviar({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
    });

    if (exito) {
      setCarta("");
    }
  }

  function aplicarSugerencia(texto: string) {
    setErrorLocal(null);
    setCarta(texto.slice(0, MAX_CARTA_LENGTH));
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="armor-panel rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#fbbf24]/25 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#22d3ee]/45 bg-[#082f49]/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#67e8f9]">
            ⚡ Enlace Satelital Stark
          </span>
          <h2
            id="titulo-formulario"
            className="font-festive mt-2.5 text-xl font-bold tracking-wide text-[#fbbf24] sm:text-2xl"
          >
            Escribe tu carta
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Envía tu mensaje por el reactor del Polo Norte y recibe tu postal.
          </p>
        </div>
      </div>

      <form onSubmit={manejarSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nombre"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#fde68a]"
            >
              Tu nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (errorLocal) setErrorLocal(null);
              }}
              placeholder="Ej. Sofía Martínez"
              disabled={cargando}
              required
              className="w-full rounded-lg border border-[#b91c1c]/60 bg-[#0b0e15] px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 transition focus:border-[#fbbf24] focus:outline-none focus:ring-2 focus:ring-[#fbbf24]/30 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="ciudad"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#fde68a]"
            >
              Tu ciudad
            </label>
            <input
              id="ciudad"
              name="ciudad"
              type="text"
              value={ciudad}
              onChange={(e) => {
                setCiudad(e.target.value);
                if (errorLocal) setErrorLocal(null);
              }}
              placeholder="Ej. Bogotá"
              disabled={cargando}
              required
              className="w-full rounded-lg border border-[#b91c1c]/60 bg-[#0b0e15] px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 transition focus:border-[#fbbf24] focus:outline-none focus:ring-2 focus:ring-[#fbbf24]/30 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#67e8f9]">
            Sugerencias rápidas
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
              <button
                key={sugerencia.etiqueta}
                type="button"
                disabled={cargando}
                onClick={() => aplicarSugerencia(sugerencia.texto)}
                className="cursor-pointer rounded-md border border-[#22d3ee]/40 bg-[#0c2330]/75 px-3 py-1.5 text-xs font-semibold text-[#a5f3fc] transition hover:border-[#fbbf24]/70 hover:bg-[#1e1b18] hover:text-[#fde68a] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/40 disabled:cursor-not-allowed disabled:opacity-50"
              >
                + {sugerencia.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="carta"
              className="block text-xs font-bold uppercase tracking-wider text-[#fde68a]"
            >
              Tu carta para Santa
            </label>
            <span
              className={`text-xs font-semibold ${
                caracteresRestantes <= 40
                  ? "text-[#f87171]"
                  : "text-slate-400"
              }`}
            >
              {carta.length}/{MAX_CARTA_LENGTH}
            </span>
          </div>
          <textarea
            id="carta"
            name="carta"
            rows={5}
            maxLength={MAX_CARTA_LENGTH}
            value={carta}
            onChange={(e) => {
              setCarta(e.target.value);
              if (errorLocal) setErrorLocal(null);
            }}
            placeholder="Querido Santa Iron Man, este año me gustaría contarte..."
            disabled={cargando}
            required
            className="w-full resize-y rounded-lg border border-[#b91c1c]/60 bg-[#0b0e15] px-4 py-3 text-base leading-relaxed text-slate-100 placeholder:text-slate-500 transition focus:border-[#fbbf24] focus:outline-none focus:ring-2 focus:ring-[#fbbf24]/30 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {errorVisible && (
          <div
            role="alert"
            className="rounded-lg border border-[#f87171]/60 bg-[#450a0a]/80 px-4 py-3 text-sm font-semibold text-[#fecaca]"
          >
            {errorVisible}
          </div>
        )}

        <button
          type="submit"
          disabled={cargando}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-[#fbbf24]/80 bg-gradient-to-r from-[#7f1d1d] via-[#b91c1c] to-[#991b1b] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#fef3c7] shadow-lg shadow-red-950/60 transition hover:from-[#991b1b] hover:via-[#dc2626] hover:to-[#b91c1c] hover:shadow-[0_0_24px_rgba(251,191,36,0.35)] focus:outline-none focus:ring-4 focus:ring-[#fbbf24]/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {cargando ? (
            <>
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#67e8f9] border-t-transparent"
              />
              Transmitiendo al Polo Norte...
            </>
          ) : (
            <>Enviar carta al Polo Norte 🚀</>
          )}
        </button>
      </form>
    </section>
  );
}

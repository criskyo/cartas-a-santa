import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { guardarCartaEnFirestore } from "@/lib/firestore";
import { MAX_CARTA_LENGTH } from "@/lib/santa";

const MODEL_NAME = "gemini-3.8-flash";

const ai = new GoogleGenAI({
  vertexai: true,
  project: "gdp-event-npaxuw",
  location: "global",
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Datos inválidos." },
      { status: 400 }
    );
  }

  const { nombre, ciudad, carta } = body as Record<string, unknown>;

  const nombreLimpio = typeof nombre === "string" ? nombre.trim() : "";
  const ciudadLimpia = typeof ciudad === "string" ? ciudad.trim() : "";
  const cartaLimpia = typeof carta === "string" ? carta.trim() : "";

  if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (cartaLimpia.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actual: ${cartaLimpia.length}).`,
      },
      { status: 400 }
    );
  }

  let respuesta = "";

  try {
    const result = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Nombre del remitente: ${nombreLimpio}
Ciudad: ${ciudadLimpia}
Carta para Santa:
"${cartaLimpia}"

Escribe la respuesta de Santa Claus en español para esta carta.`,
      config: {
        systemInstruction:
          "Eres Santa Claus al más puro estilo de Iron Man (Tony Stark): un genio inventor, carismático, ingenioso, seguro de sí mismo y con un gran corazón navideño, que dirige el taller de alta tecnología del Polo Norte. Responde en español de forma divertida, heroica y cálida, dirigiéndote por su nombre al remitente, mencionando su ciudad y respondiendo directamente a lo que escribió en su carta. Usa guiños al estilo Stark mezclados con Navidad: tu trineo Mark XXV impulsado por un reactor Arc, los elfos-ingenieros, J.A.R.V.I.S. revisando la lista de buenos deseos, Rodolfo con sensores láser o propulsores de repuesto, y un toque de humor elegante. Mantén la respuesta breve (2 a 3 párrafos cortos). Termina con una despedida con actitud heroica y festiva (por ejemplo: 'Con energía al máximo y espíritu navideño,'), sin escribir la firma 'Santa Claus' ni 'Polo Norte' al final porque la postal ya la incluye.",
      },
    });

    respuesta = result.text?.trim() ?? "";

    if (!respuesta) {
      return NextResponse.json(
        {
          error:
            "Santa recibió tu carta, pero no pudo escribir la respuesta en este momento. Intenta de nuevo.",
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Error generando respuesta con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "No se pudo conectar con el taller de Santa (Vertex AI). Verifica las credenciales e intenta nuevamente.",
      },
      { status: 502 }
    );
  }

  let id: string | null = null;
  let saved = false;
  const createdAt = new Date().toISOString();

  try {
    id = await guardarCartaEnFirestore({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
      respuesta,
    });
    saved = true;
  } catch (error) {
    console.error("Error guardando carta en Firestore:", error);
  }

  return NextResponse.json(
    {
      respuesta,
      id: id ?? crypto.randomUUID(),
      createdAt,
      saved,
    },
    { status: 201 }
  );
}

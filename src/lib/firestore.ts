import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";
import type { CartaInput, CartaReciente } from "./santa";

const COLLECTION_CARTAS = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreSanta?: Firestore;
};

function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreSanta) {
    globalForFirestore.__firestoreSanta = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-npaxuw",
    });
  }
  return globalForFirestore.__firestoreSanta;
}

export interface GuardarCartaParams extends CartaInput {
  respuesta: string;
}

/**
 * Guarda una carta y la respuesta de Santa en la colección `cartas` de Firestore
 * usando Application Default Credentials (ADC) y timestamp del servidor.
 */
export async function guardarCartaEnFirestore({
  nombre,
  ciudad,
  carta,
  respuesta,
}: GuardarCartaParams): Promise<string> {
  const db = getFirestoreClient();
  const docRef = await db.collection(COLLECTION_CARTAS).add({
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Obtiene las cartas más recientes desde Firestore ordenadas por `createdAt` descendente,
 * proyectando únicamente los campos públicos: id, nombre, ciudad, respuesta y createdAt.
 */
export async function obtenerCartasRecientesFirestore(
  limite = 20
): Promise<CartaReciente[]> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLLECTION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    const rawCreatedAt = data.createdAt;
    let createdAt: string;

    if (rawCreatedAt instanceof Timestamp) {
      createdAt = rawCreatedAt.toDate().toISOString();
    } else if (typeof rawCreatedAt === "string") {
      createdAt = rawCreatedAt;
    } else {
      createdAt = new Date().toISOString();
    }

    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt,
    };
  });
}

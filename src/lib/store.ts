import type { CartaRegistro } from "./santa";

const globalForStore = globalThis as typeof globalThis & {
  __cartasSantaStore?: CartaRegistro[];
};

const cartasStore: CartaRegistro[] =
  globalForStore.__cartasSantaStore ?? [];

if (!globalForStore.__cartasSantaStore) {
  globalForStore.__cartasSantaStore = cartasStore;
}

const MAX_HISTORIAL = 50;

/**
 * Guarda una nueva carta al inicio de la lista en memoria.
 */
export function agregarCarta(registro: CartaRegistro): void {
  cartasStore.unshift(registro);
  if (cartasStore.length > MAX_HISTORIAL) {
    cartasStore.length = MAX_HISTORIAL;
  }
}

/**
 * Devuelve las cartas más recientes almacenadas en memoria.
 */
export function obtenerCartasRecientes(limite = 20): CartaRegistro[] {
  return cartasStore.slice(0, limite);
}

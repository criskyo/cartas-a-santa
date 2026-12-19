export const MAX_CARTA_LENGTH = 500;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro extends CartaInput {
  id: string;
  respuesta: string;
  fecha: string;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  carta?: string;
}

type PlantillaRespuesta = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre}:

Muchas gracias por tu hermosa carta desde ${ciudad}. Esta mañana, mientras nevaba suavemente sobre el Polo Norte, los elfos la colocaron justo sobre mi escritorio junto a una taza de chocolate caliente.

Rodolfo y los demás renos ya están practicando sus vuelos nocturnos y el trineo brilla como nunca para cruzar el cielo rumbo a ${ciudad}. Sigue llenando tus días de alegría, amabilidad y buenos deseos.

Con todo mi cariño navideño,`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}! Qué alegría recibir noticias tuyas desde ${ciudad}.

Agradezco de corazón que te hayas tomado el tiempo de escribirme esta carta tan especial. En el taller, los elfos cantaban villancicos mientras leían tus palabras y anotaban cada detalle en nuestro gran libro dorado.

Muy pronto engancharemos a Rodolfo al frente del trineo, cuya nariz roja nos guiará sin perdernos hasta los tejados de ${ciudad}. ¡No olvides dejar un poco de ilusión bajo el árbol!

Un abrazo enorme desde la nieve,`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre}, ¡saludos mágicos hasta ${ciudad}!

Gracias por enviarme tu carta al Polo Norte; mensajes como el tuyo hacen que la magia de la Navidad brille todavía más fuerte. Los elfos han estado trabajando sin descanso en los últimos preparativos y sonrieron mucho al recibir tu sobre.

El trineo ya está casi listo y Rodolfo anda muy entusiasmado revisando la ruta hacia ${ciudad}. Mantén siempre esa chispa de bondad y esperanza en tu corazón.

Felices fiestas y hasta pronto,`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Mi estimado/a ${nombre} de ${ciudad}:

¡Muchas gracias por tu carta! Llegó volando con el viento helado del norte y nos llenó el taller de entusiasmo. Hasta los elfos más ocupados hicieron una pausa para celebrar lo especial que fue leerte.

Esta Nochebuena, el trineo despegará puntual y la luz de Rodolfo iluminará el camino sobre ${ciudad}. Espero que estas fiestas te traigan momentos inolvidables junto a quienes más quieres.

Con mucho afecto,`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre}:

Desde las tierras nevadas del Polo Norte te envío un cálido saludo hasta ${ciudad}, y te agradezco sinceramente por compartir tus deseos conmigo en tu carta.

Los elfos ya guardaron tu mensaje en el archivo oficial de la Navidad y están afinando los cascabeles del trineo. Rodolfo dice que está más que listo para volar sobre ${ciudad} bajo las estrellas de diciembre.

Que la paz y la magia te acompañen siempre,`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus.
 *
 * Nota de arquitectura: esta función es asíncrona para que pueda reemplazarse
 * directamente por una llamada a un modelo de IA (por ejemplo, Gemini) sin
 * modificar los endpoints que la consumen.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const indice =
    (nombre.length + ciudad.length + carta.length + Math.floor(Math.random() * PLANTILLAS_SANTA.length)) %
    PLANTILLAS_SANTA.length;

  const plantilla = PLANTILLAS_SANTA[indice];
  return plantilla({ nombre, ciudad, carta });
}

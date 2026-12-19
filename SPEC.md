# Especificación Técnica — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a los usuarios escribir y enviar una carta dirigida a Santa Claus, recibir una respuesta personalizada en formato de postal del Polo Norte y consultar las cartas enviadas recientemente.

El proyecto sirve como base funcional lista para ejecutarse localmente o desplegarse en contenedor sobre **Google Cloud Run**, preparada para evolucionar hacia respuestas generadas con inteligencia artificial y persistencia en base de datos.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (`App Router`, `output: "standalone"`)
- **Lenguaje:** TypeScript 5 (`strict: true`)
- **UI y estilos:** React 19 y Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tipografías:** Google Fonts (`Playfair Display` y `Plus Jakarta Sans`) mediante `next/font/google`
- **Backend / API:** Route Handlers de Next.js (`src/app/api/carta/route.ts`)
- **Contenedorización y despliegue:** Docker multi-etapa (`node:20-alpine`) configurado para Google Cloud Run (`0.0.0.0:8080`)

---

## 3. Funcionalidades

### Formulario de envío (`src/components/CartaForm.tsx`)
- Diseño responsivo en el panel izquierdo con tres campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa**.
- **Chips de sugerencias rápidas** que rellenan el área de texto con mensajes navideños prediseñados.
- **Validación y límites:** verifica que ninguno de los 3 campos esté vacío tras limpiar espacios y limita la carta a un máximo de **500 caracteres** (`MAX_CARTA_LENGTH = 500`), con contador en vivo.
- Botón **"Enviar carta al Polo Norte"** que se deshabilita durante la petición y muestra retroalimentación si ocurre algún error de validación o de red.

### Postal de Santa (`src/components/BuzonPostal.tsx`)
- Ubicada en la primera pestaña (**"Postal de Santa"**) del buzón postal navideño en el panel derecho.
- Al enviar una carta, muestra el estado de carga **"Los elfos están entregando tu carta..."**.
- Al recibir la respuesta de `POST /api/carta`, renderiza una postal con borde de correo aéreo, timbre del Polo Norte, nombre y ciudad del destinatario, fecha, mensaje festivo de Santa y un desplegable para revisar la carta original enviada.

### Cartas recientes (`src/components/BuzonPostal.tsx` + `src/app/api/carta/route.ts`)
- Segunda pestaña (**"Cartas recientes"**) del buzón, sincronizada inicialmente mediante `GET /api/carta` y actualizada al instante tras cada envío.
- Muestra el listado de cartas almacenadas (ordenado de la más reciente a la más antigua) con nombre, ciudad, fecha, extracto del mensaje y un botón **"Leer postal de Santa →"** para abrir esa respuesta en la pestaña principal.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts        # Endpoints GET y POST /api/carta
│   │   ├── globals.css             # Configuración de Tailwind CSS v4 y estilo .postcard-border
│   │   ├── layout.tsx              # Layout raíz, fuentes y metadatos en español
│   │   └── page.tsx                # Interfaz principal en dos paneles
│   ├── components/
│   │   ├── BuzonPostal.tsx         # Panel derecho: pestañas, postal y listado reciente
│   │   └── CartaForm.tsx           # Panel izquierdo: formulario, chips y validaciones
│   └── lib/
│       ├── santa.ts                # Tipos, MAX_CARTA_LENGTH y generarRespuesta()
│       └── store.ts                # Almacenamiento en memoria (agregarCarta, obtenerCartasRecientes)
├── .dockerignore                   # Excluye node_modules, .next, .git y .env*
├── .gcloudignore                   # Excluye node_modules, .next, .git y .env*
├── .gitignore                      # Ignora artefactos de Next.js, dependencias y .env*
├── Dockerfile                      # Build multi-etapa para producción en puerto 8080
├── next.config.ts                  # Configurado con output: "standalone"
├── package.json                    # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs              # Plugin @tailwindcss/postcss
├── SPEC.md                         # Este documento de especificación
└── tsconfig.json                   # Configuración de TypeScript y alias @/*
```

---

## 5. Cómo correr en local

Requisitos previos: **Node.js 20+** y **npm**.

1. Instalar las dependencias del proyecto:
   ```powershell
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```powershell
   npm run dev
   ```
3. Abrir en el navegador:
   ```text
   http://localhost:3000
   ```

Para probar la compilación de producción en local:
```powershell
npm run build
npm run start
```

---

## 6. Cómo desplegar en Cloud Run

La aplicación incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que escucha en `0.0.0.0:8080` con usuario no-root (`nextjs`), y archivos `.dockerignore` / `.gcloudignore` configurados.

Requisitos previos: **Google Cloud CLI (`gcloud`)** autenticado y con un proyecto seleccionado (`gcloud config set project <TU_PROJECT_ID>`).

Despliegue directo desde el código fuente:
```powershell
gcloud run deploy correspondencia-santa `
  --source . `
  --region us-central1 `
  --allow-unauthenticated
```

Al finalizar, Cloud Run devolverá la URL pública HTTPS del servicio.

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas por ahora:** la función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` selecciona entre 5 plantillas cálidas en español que personalizan el nombre y la ciudad, mencionan a los elfos, a Rodolfo o al trineo, y agradecen la carta. Se definió como función `async` para mantener la misma firma cuando se integre un modelo de IA.
- **Cartas guardadas en memoria:** `src/lib/store.ts` almacena los envíos en un arreglo en memoria del servidor (anclado a `globalThis` para sobrevivir recargas en desarrollo, con un tope de 50 registros en historial y lectura de hasta 20 recientes por defecto). Esto evita configurar una base de datos en esta primera versión, sabiendo que los datos se reinician al reiniciar el contenedor o escalar instancias en Cloud Run.
- **Modo `standalone` en Next.js:** reduce el tamaño de la imagen final en Docker al copiar únicamente el servidor compilado (`server.js`) y los estáticos necesarios en la etapa `runner`.
- **Validación en cliente y servidor:** el formulario valida en el navegador para ofrecer feedback inmediato, y `POST /api/carta` vuelve a validar tipos, campos no vacíos y límite de 500 caracteres en el servidor.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:** reemplazar el cuerpo de `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` por una llamada a un modelo generativo (por ejemplo, Gemini API) usando variables de entorno seguras para la clave o credenciales de servicio.
- **Guardar las cartas de forma permanente:** reemplazar el almacenamiento en memoria de `src/lib/store.ts` por una base de datos persistente (por ejemplo, Cloud Firestore o Cloud SQL / PostgreSQL) para conservar el historial entre reinicios y múltiples réplicas de Cloud Run.
- **Pruebas automatizadas:** añadir pruebas unitarias para `generarRespuesta` / validaciones del endpoint y pruebas end-to-end para el flujo completo del formulario y el buzón.

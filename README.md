# Royo Avatar AI — entrega para Claude
Abre este ZIP en Claude y solicita que continúe el proyecto como una aplicación web privada adaptable a Android y Mac. El archivo index.html es un laboratorio local funcional: importa imágenes, ajusta brillo, contraste y saturación, exporta PNG y guarda una ficha JSON del personaje. No simula generación de IA.

## Objetivo
Estudio de personajes originales adultos para videojuegos, realismo fotográfico, referencias autorizadas, ropa personalizada, consistencia visual y animación. Interfaz fija con herramientas desplegables y vista principal grande.

## Integración pendiente
Conectar un backend autenticado a un proveedor de generación con moderación activa. Mantener claves solo en servidor y almacenar resultados privados. La prueba previa del proveedor Fal.ai no se ejecutó por falta de créditos. No tratar un botón como funcional hasta recibir y visualizar un resultado real. No generar imágenes íntimas falsas de personas reales ni desactivar moderación.

## Flujo de producción
1. Crear un personaje original o importar referencia autorizada; registrar nombre y consentimiento.
2. Generar imagen base y aprobarla antes de generar variantes. Preservar ropa y proporciones dentro de límites del servicio.
3. Generar vistas frontales, posteriores, perfiles y superiores. Crear 15 o 30 poses independientes: reposo, caminata, carrera, salto, aterrizaje, saludo, baile y gestos.
4. Animar una imagen aprobada mediante un servicio de imagen a video y comprobar continuidad facial, ropa y ausencia de deformaciones. Para control jugable, crear malla 3D, texturas y rig por separado.
5. Exportar PNG, MP4 y secuencias; GLB únicamente cuando exista una malla real con rig validado. No prometer reconstrucción perfecta de un cuerpo oculto en una foto.

## Criterios de aceptación
- Una generación real aprobada, con archivo descargable y errores visibles.
- Una edición real de imagen y una secuencia de varias vistas consistentes.
- Una animación reproducible y descargable, con resolución y duración verificadas.
- Probar Android y escritorio. Nunca presentar una imagen de muestra como salida generada.
- Conservar historial y exportaciones, costos visibles y control explícito antes de lotes.
- Mantener las funciones locales existentes.

## Cómo instalarla como app
La app funciona sin internet una vez abierta, pero para instalarla debe servirse por HTTPS (no desde el archivo suelto):
1. Sube **todo el contenido de esta carpeta** (index.html, manifest.webmanifest, sw.js y la carpeta icons) a un repositorio de GitHub, por ejemplo `royo-avatar-ai`.
2. En el repositorio: Settings → Pages → Branch `main`, carpeta `/ (root)` → Save.
3. Abre la dirección `https://fernando1287.github.io/royo-avatar-ai/`.
   - **Android (Chrome):** botón "Instalar app" arriba, o menú ⋮ → "Instalar aplicación".
   - **Mac (Chrome/Edge):** ícono de instalar en la barra de direcciones.
   - **Mac (Safari):** Archivo → "Añadir al Dock".
   - **iPhone (Safari):** Compartir → "Añadir a pantalla de inicio".
4. Cuando cambies index.html, sube el número de `CACHE` en sw.js (v1 → v2) para que la app instalada se actualice.

## Cambios de la revisión (v1 app)
- Convertida en app instalable (PWA): manifest, service worker (funciona sin conexión) e íconos.
- Ajustes de brillo/contraste/saturación funcionan también en Safari antiguo (antes no se aplicaban porque no soporta `ctx.filter`).
- Fotos muy grandes (más de 16 MP) se reducen automáticamente para no romper el canvas en móviles; se avisa en pantalla.
- Se puede volver a importar la misma imagen y arrastrar imágenes a la vista.
- Deslizadores más fluidos con imágenes grandes.
- Nombre, ajustes y configuración se guardan entre sesiones.
- Los archivos exportados usan el nombre del personaje; la ficha JSON etiqueta los ajustes e incluye datos de la imagen.
- Aviso visible de por qué el botón de exportar está desactivado.

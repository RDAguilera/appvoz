# SanBa Voz (AppVoz)

Aplicación web (PWA) de comunicación aumentativa y alternativa: pictogramas, frases rápidas,
constructor de frases y texto a voz. Funciona sin conexión y se puede instalar en el celular.

## Desarrollo

Requisitos: [Node.js](https://nodejs.org) 22 o superior.

```powershell
npm install        # una sola vez
npm run dev        # servidor de desarrollo con recarga automática
npm run build      # genera la carpeta dist/ (lo que se publica)
npm run preview    # sirve dist/ para probar la app tal como se publica (modo offline incluido)
npm test           # pruebas automáticas (Vitest)
npm run lint       # ESLint: revisa errores y malas costumbres en el código
npm run tipos      # revisa los tipos de TypeScript
npm run verificar  # avisa si alguna página usa una imagen que no existe
```

## Estructura

| Ruta | Contenido |
| --- | --- |
| `*.html`, `carson/` | Las páginas de la app (cada una es un punto de entrada de Vite) |
| `src/` | Código compartido en TypeScript y estilos (`main.ts`, `estilos.css`) |
| `src/tableros/` | Los pictogramas: un `.json` por pantalla (`comunicador`, `carson`, `construir-frases`) y el código que los dibuja |
| `src/voz/` | Motor de voz (`motor.ts`), perfil del usuario (`perfil.ts`) y ventana de ajustes (`ajustes.ts`), con sus pruebas |
| `public/img/` | Pictogramas e imágenes (se copian tal cual al build) |
| `public/` | Íconos de la app y archivos fijos |
| `vite.config.ts` | Build, manifest de la PWA y modo sin conexión (Workbox) |
| `scripts/` | Herramientas de mantenimiento |

Las imágenes de `public/img/` están en WebP. Para agregar un pictograma ver "Agregar o cambiar pictogramas" más abajo.
No hace falta registrar nada para el modo sin conexión: el build lo incluye solo.

## Agregar o cambiar pictogramas

Los pictogramas ya no están escritos en el HTML: están en `src/tableros/*.json`.

1. Poné la imagen PNG en `public/img/` (por ejemplo `public/img/alimentos/sopa.png`) y corré `npm run webp -- --borrar-originales`: la convierte a WebP (pesa la mitad, se ve igual).
2. Abrí el JSON de la pantalla y agregá un bloque dentro de la sección que corresponda:
   ```json
   { "texto": "SOPA", "imagen": "img/alimentos/sopa.webp" }
   ```
   - `texto`: lo que dice la voz. `etiqueta` (opcional): un texto más corto para el botón.
   - `icono`: nombre de un ícono de Material Icons, para palabras sin pictograma. `soloTexto: true`: la palabra se muestra en letras grandes (A, DE, UN...).
   - `color`, `tamano`, `alt`, `imagenAlternativa`: opcionales (ver `src/tableros/tipos.ts`).
3. Corré `npm test` (avisa si falta algo o se repite un pictograma) y `npm run verificar` (avisa si falta una imagen).

Cada página tiene un marcador `<div data-tablero="...">` que se reemplaza por las secciones del tablero.
Ojo: ese reemplazo ocurre después de que corren los `<script>` comunes del HTML, así que esos scripts
tienen que esperar a `DOMContentLoaded` o escuchar los clics en el documento.

## Publicación

Cada vez que se une un cambio a `main`, GitHub Actions compila la app y la publica en GitHub Pages
(`.github/workflows/desplegar.yml`). En el repositorio, en *Settings → Pages*, el origen debe ser
**GitHub Actions**.

## Créditos

Pictogramas: Sergio Palao. Origen: [ARASAAC](https://arasaac.org). Licencia CC BY-NC-SA.
Propiedad del Gobierno de Aragón (España).

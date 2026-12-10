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
npm run tipos      # revisa los tipos de TypeScript
npm run verificar  # avisa si alguna página usa una imagen que no existe
```

## Estructura

| Ruta | Contenido |
| --- | --- |
| `*.html`, `carson/` | Las páginas de la app (cada una es un punto de entrada de Vite) |
| `src/` | Código compartido en TypeScript y estilos (`main.ts`, `estilos.css`) |
| `src/voz/` | Motor de voz (`motor.ts`), perfil del usuario (`perfil.ts`) y ventana de ajustes (`ajustes.ts`), con sus pruebas |
| `public/img/` | Pictogramas e imágenes (se copian tal cual al build) |
| `public/` | Íconos de la app y archivos fijos |
| `vite.config.ts` | Build, manifest de la PWA y modo sin conexión (Workbox) |
| `scripts/` | Herramientas de mantenimiento |

Para agregar un pictograma: copiá el PNG a `public/img/<categoría>/` y usalo en la página.
No hace falta registrar nada para el modo sin conexión: el build lo incluye solo.

## Publicación

Cada vez que se une un cambio a `main`, GitHub Actions compila la app y la publica en GitHub Pages
(`.github/workflows/desplegar.yml`). En el repositorio, en *Settings → Pages*, el origen debe ser
**GitHub Actions**.

## Créditos

Pictogramas: Sergio Palao. Origen: [ARASAAC](https://arasaac.org). Licencia CC BY-NC-SA.
Propiedad del Gobierno de Aragón (España).

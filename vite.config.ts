import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { resolve } from 'node:path';

// Cada página de la app es un punto de entrada independiente (sitio de varias páginas).
const paginas = [
  'index.html',
  'frases.html',
  'texto.html',
  'texto_chat.html',
  'construir_frases.html',
  'evento_interactivo.html',
  'carson/comunicador_educativo.html',
];

export default defineConfig({
  // Rutas relativas: la app funciona igual en la raíz de un dominio o en un subdirectorio
  // (GitHub Pages sirve el sitio en /appvoz/).
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        paginas.map(p => [p.replace(/\.html$/, '').replace(/\//g, '-'), resolve(__dirname, p)]),
      ),
    },
  },
  optimizeDeps: { entries: paginas },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // el registro se hace en src/main.ts
      includeAssets: ['img/**/*', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'SanBa Voz',
        short_name: 'SanBa Voz',
        description: 'App de síntesis de voz personalizada y frases rápidas.',
        lang: 'es-AR',
        start_url: './index.html',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#ffffff',
        theme_color: '#b2d0e5',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        // Todo lo que genera el build (páginas, JS, CSS, imágenes) queda disponible sin conexión.
        globPatterns: ['**/*.{html,js,css,png,svg,webp,jpg,jpeg,webmanifest}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: null, // sitio de varias páginas: no hay una página "shell" única
        cleanupOutdatedCaches: true,
        // Borra las cachés del service worker anterior (appvoz-cache-vXX).
        importScripts: ['limpiar-cache-anterior.js'],
        runtimeCaching: [
          {
            // Tipografías e íconos de Google Fonts: se guardan la primera vez que se usan.
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});

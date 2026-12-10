// Se ejecuta dentro del service worker nuevo (lo carga Workbox con importScripts).
// Elimina las cachés del service worker anterior de la app ("appvoz-cache-vXX"),
// que ya no se usan y ocupan espacio en el dispositivo.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(nombres =>
      Promise.all(
        nombres
          .filter(nombre => nombre.startsWith('appvoz-cache-'))
          .map(nombre => caches.delete(nombre)),
      ),
    ),
  );
});

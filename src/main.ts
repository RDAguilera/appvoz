// Punto de entrada común a todas las páginas: estilos y modo sin conexión.
import './estilos.css';
import { registerSW } from 'virtual:pwa-register';

// Registra el service worker (Workbox). Con registerType "autoUpdate", cuando hay una
// versión nueva se instala sola y se aplica la próxima vez que se abre la app.
registerSW({
  immediate: true,
  onRegisterError(error) {
    console.warn('No se pudo registrar el service worker:', error);
  },
});

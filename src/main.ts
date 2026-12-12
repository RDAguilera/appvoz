// Punto de entrada común a todas las páginas: estilos, modo sin conexión y voz.
import './estilos.css';
import { registerSW } from 'virtual:pwa-register';
import { crearMensaje, detener, hablar } from './voz/motor';
import { iniciarAjustes } from './voz/ajustes';
import { iniciarEfectoVoz } from './voz/resaltado';
import { iniciarFrases } from './frases';
import { iniciarTableros } from './tableros';

// Puente para los scripts que siguen dentro de cada HTML (ver globales.d.ts).
window.hablar = hablar;
window.detenerVoz = detener;
window.crearMensajeDeVoz = (texto: string) => crearMensaje(texto);

// Primero los tableros: los scripts de cada página buscan sus botones al cargar.
iniciarTableros();
iniciarFrases();
iniciarAjustes();
iniciarEfectoVoz();

// Registra el service worker (Workbox). Con registerType "autoUpdate", cuando hay una
// versión nueva se instala sola y se aplica la próxima vez que se abre la app.
registerSW({
  immediate: true,
  onRegisterError(error) {
    console.warn('No se pudo registrar el service worker:', error);
  },
});

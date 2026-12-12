// Motor de voz: la única copia del código que habla. Antes cada página tenía la suya.

import { leerPerfil, type Perfil } from './perfil';

/** Subconjunto de SpeechSynthesisVoice que usamos (y que se puede simular en las pruebas). */
export interface VozInfo {
  name: string;
  lang: string;
  voiceURI: string;
  gender?: string;
}

/** Idioma preferido: español de Argentina. */
export const IDIOMA = 'es-AR';

/**
 * Si el texto está todo en mayúsculas ("BUEN DÍA"), lo pasa a minúsculas:
 * muchas voces deletrean las palabras en mayúsculas como si fueran siglas.
 */
export function normalizarTexto(texto: string): string {
  const hayLetras = /[a-záéíóúñü]/i.test(texto);
  return hayLetras && texto === texto.toUpperCase() ? texto.toLowerCase() : texto;
}

function esEspanol(voz: VozInfo): boolean {
  return voz.lang.toLowerCase().replace('_', '-').startsWith('es');
}

/** Solo las voces en español, con las argentinas primero. */
export function vocesEnEspanol<T extends VozInfo>(voces: readonly T[]): T[] {
  const puntaje = (v: T) => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    if (lang === 'es-ar') return 0;
    if (lang === 'es-419' || lang === 'es-us' || lang === 'es-mx') return 1;
    return 2;
  };
  return voces
    .filter(esEspanol)
    .map((v, i) => ({ v, i }))
    .sort((a, b) => puntaje(a.v) - puntaje(b.v) || a.i - b.i)
    .map(x => x.v);
}

/**
 * Elige la voz a usar: la guardada por el usuario si sigue disponible; si no,
 * la mejor voz en español (argentina > latinoamericana > cualquier español);
 * y si no hay ninguna en español, la primera disponible.
 */
export function elegirVoz<T extends VozInfo>(voces: readonly T[], vozURI: string): T | undefined {
  if (vozURI) {
    const guardada = voces.find(v => v.voiceURI === vozURI);
    if (guardada) return guardada;
  }
  return vocesEnEspanol(voces)[0] ?? voces[0];
}

/** Adivina el género de una voz por su nombre (los navegadores no lo informan). */
export function generoDeVoz(voz: VozInfo): 'Femenina' | 'Masculina' | 'Desconocido' {
  const nombre = voz.name.toLowerCase();
  // "female" se revisa antes que "male", porque "female" contiene la palabra "male".
  if (/(female|mujer|paulina|soledad|helena|sabina|elena|laura|monica|mónica|dalia|elvira|salome|salomé|paloma|camila|valentina)/.test(nombre)) {
    return 'Femenina';
  }
  if (/(male|hombre|miguel|jorge|pablo|raul|raúl|diego|juan|alvaro|álvaro|tomas|tomás|lorenzo)/.test(nombre)) {
    return 'Masculina';
  }
  if (voz.gender === 'female') return 'Femenina';
  if (voz.gender === 'male') return 'Masculina';
  return 'Desconocido';
}

function sintesis(): SpeechSynthesis | null {
  return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
}

// ---------------------------------------------------------------------------
// Avisos de estado: permiten mostrar en pantalla que la voz está hablando.
// Se emiten como eventos en `document` (ver resaltado.ts, que los usa).
// ---------------------------------------------------------------------------

/** Alguien pidió hablar (se emite en el mismo instante del toque). detail: { texto } */
export const EVENTO_VOZ_PEDIDA = 'voz-pedida';
/** La voz empezó a sonar. detail: { texto } */
export const EVENTO_VOZ_INICIO = 'voz-inicio';
/** La voz terminó o se cortó. */
export const EVENTO_VOZ_FIN = 'voz-fin';
/** La voz llegó a una palabra (no todos los navegadores lo informan). detail: { texto, indice } */
export const EVENTO_VOZ_PALABRA = 'voz-palabra';

export interface DetalleVoz {
  /** El texto que se está diciendo, tal como lo recibe la voz. */
  texto: string;
  /** Posición del carácter donde está la voz (solo en EVENTO_VOZ_PALABRA). */
  indice?: number;
}

function avisar(tipo: string, detalle?: DetalleVoz): void {
  if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent(tipo, { detail: detalle }));
}

/** El mensaje que está sonando ahora (los que se cortaron o ya terminaron no cuentan). */
let sonando: SpeechSynthesisUtterance | null = null;
let vigilante: ReturnType<typeof setInterval> | undefined;

/** ¿Está hablando la voz en este momento? */
export function estaHablando(): boolean {
  return sonando !== null;
}

function terminar(mensaje?: SpeechSynthesisUtterance): void {
  // Un mensaje que se cortó para dar paso a otro no debe apagar el aviso del nuevo.
  if (!sonando || (mensaje && mensaje !== sonando)) return;
  sonando = null;
  clearInterval(vigilante);
  vigilante = undefined;
  avisar(EVENTO_VOZ_FIN);
}

function seguirMensaje(mensaje: SpeechSynthesisUtterance): void {
  mensaje.addEventListener('start', () => {
    sonando = mensaje;
    avisar(EVENTO_VOZ_INICIO, { texto: mensaje.text });
    // Algunos navegadores (sobre todo en iPhone) a veces no avisan el final:
    // mientras suena, se revisa cada tanto que la voz siga hablando.
    clearInterval(vigilante);
    vigilante = setInterval(() => {
      const synth = sintesis();
      if (synth && !synth.speaking && !synth.pending) terminar(mensaje);
    }, 700);
  });
  mensaje.addEventListener('end', () => terminar(mensaje));
  mensaje.addEventListener('error', () => terminar(mensaje));
  mensaje.addEventListener('boundary', evento => {
    if (sonando === mensaje) avisar(EVENTO_VOZ_PALABRA, { texto: mensaje.text, indice: evento.charIndex });
  });
}

/** Espera a que el navegador cargue las voces (en algunos llegan después de abrir la página). */
function esperarVoces(synth: SpeechSynthesis, ms = 2000): Promise<SpeechSynthesisVoice[]> {
  const ya = synth.getVoices();
  if (ya.length > 0) return Promise.resolve(ya);
  return new Promise(resolve => {
    const terminar = () => {
      synth.removeEventListener('voiceschanged', terminar);
      clearTimeout(reloj);
      resolve(synth.getVoices());
    };
    const reloj = setTimeout(terminar, ms);
    synth.addEventListener('voiceschanged', terminar);
  });
}

/** Voces en español disponibles en este dispositivo. */
export async function obtenerVoces(): Promise<SpeechSynthesisVoice[]> {
  const synth = sintesis();
  if (!synth) return [];
  return vocesEnEspanol(await esperarVoces(synth));
}

/** Crea un mensaje de voz con el perfil del usuario (voz, tono, velocidad y volumen). */
export function crearMensaje(texto: string, perfil: Perfil = leerPerfil()): SpeechSynthesisUtterance {
  const mensaje = new SpeechSynthesisUtterance(normalizarTexto(texto));
  mensaje.lang = IDIOMA;
  mensaje.pitch = perfil.tono;
  mensaje.rate = perfil.velocidad;
  mensaje.volume = perfil.volumen;
  const synth = sintesis();
  const voz = synth ? elegirVoz(synth.getVoices(), perfil.vozURI) : undefined;
  if (voz) mensaje.voice = voz;
  seguirMensaje(mensaje);
  return mensaje;
}

/**
 * Dice el texto en voz alta. Corta lo que se esté diciendo para no encolar frases.
 * Devuelve false si este navegador no tiene síntesis de voz.
 *
 * Si las voces ya están cargadas, empieza a hablar en el mismo instante del toque
 * (iPhone/Safari exige que sea dentro del gesto del usuario); si no, espera a que lleguen.
 */
export function hablar(texto: string): boolean {
  const synth = sintesis();
  if (!synth || !texto.trim()) return false;
  avisar(EVENTO_VOZ_PEDIDA, { texto });
  const decir = () => {
    synth.cancel();
    synth.speak(crearMensaje(texto));
  };
  if (synth.getVoices().length > 0) decir();
  else void esperarVoces(synth).then(decir);
  return true;
}

export function detener(): void {
  sintesis()?.cancel();
  terminar();
}

// Efecto visual mientras la voz habla:
//  - el pictograma tocado se resalta (borde y brillo) hasta que termina de sonar;
//  - al reproducir una frase armada, se marca la zona de la frase y, si el navegador
//    avisa en qué palabra va, cada pictograma en el momento en que suena;
//  - un indicador fijo "Hablando" con un botón para detener la voz.
// Los estilos están en estilos.css (clases hablando, hablando-frase y hablando-zona).

import {
  detener,
  EVENTO_VOZ_FIN,
  EVENTO_VOZ_INICIO,
  EVENTO_VOZ_PALABRA,
  EVENTO_VOZ_PEDIDA,
  normalizarTexto,
  type DetalleVoz,
} from './motor';

/**
 * Dada la lista de palabras de una frase (en el orden en que se dicen, separadas por un
 * espacio) y la posición del carácter que está sonando, devuelve cuál de ellas es.
 * Devuelve -1 si la posición no cae en ninguna.
 */
export function indiceDePalabra(textos: readonly string[], indiceCaracter: number): number {
  let inicio = 0;
  for (let i = 0; i < textos.length; i++) {
    const largo = textos[i]?.length ?? 0;
    if (indiceCaracter >= inicio && indiceCaracter < inicio + largo) return i;
    inicio += largo + 1; // +1 por el espacio que las separa
  }
  return -1;
}

const CLASE_BOTON = 'hablando';
const CLASE_ITEM = 'hablando-frase';
const CLASE_ZONA = 'hablando-zona';

function crearIndicador(): HTMLElement {
  const indicador = document.createElement('div');
  indicador.id = 'indicador-voz';
  indicador.className =
    'hidden fixed right-3 top-16 z-50 items-center gap-2 rounded-full bg-amber-500 py-1.5 pl-3 pr-1.5 text-sm font-semibold text-white shadow-lg';

  // Barritas que laten (solo si la persona no pidió reducir el movimiento)
  const barras = document.createElement('span');
  barras.className = 'flex h-4 items-end gap-0.5';
  barras.setAttribute('aria-hidden', 'true');
  [0, 150, 300].forEach(demora => {
    const barra = document.createElement('span');
    barra.className = 'block h-4 w-1 rounded bg-white motion-safe:animate-pulse';
    barra.style.animationDelay = `${demora}ms`;
    barras.append(barra);
  });

  const texto = document.createElement('span');
  texto.textContent = 'Hablando';

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className =
    'flex h-7 w-7 items-center justify-center rounded-full bg-white/25 hover:bg-white/40 focus:outline-none focus:ring-2 focus:ring-white';
  boton.setAttribute('aria-label', 'Detener la voz');
  boton.title = 'Detener';
  // Cuadradito de "detener" dibujado con CSS: no depende de la fuente de íconos (que no está en todas las páginas ni sin conexión).
  const icono = document.createElement('span');
  icono.className = 'block h-3 w-3 rounded-sm bg-white';
  icono.setAttribute('aria-hidden', 'true');
  boton.append(icono);
  boton.addEventListener('click', () => detener());

  indicador.append(barras, texto, boton);
  document.body.append(indicador);
  return indicador;
}

/** Elementos de la frase armada en las pantallas "Construir frases" y Carson. */
function frasearmada(): { zona: HTMLElement; items: HTMLElement[]; textos: string[] } | null {
  const zona = document.getElementById('frase-construida');
  if (!zona) return null;
  const items = [...zona.querySelectorAll<HTMLElement>('.frase-picto')];
  return { zona, items, textos: items.map(i => i.textContent?.trim() ?? '') };
}

function esLaFrase(texto: string, textos: readonly string[]): boolean {
  return textos.length > 0 && normalizarTexto(textos.join(' ')) === texto;
}

export function iniciarEfectoVoz(): void {
  const indicador = crearIndicador();

  // Qué botón se tocó para pedir la voz. El pedido llega dentro del mismo clic;
  // pasado ese instante, el botón ya no cuenta (por ejemplo si solo se agregó a la frase).
  let tocado: HTMLElement | null = null;
  let esperando: HTMLElement | null = null;
  let resaltado: HTMLElement | null = null;

  document.addEventListener(
    'click',
    evento => {
      const objetivo = evento.target instanceof Element ? evento.target : null;
      tocado = objetivo?.closest<HTMLElement>('[data-pictograma]') ?? null;
      setTimeout(() => {
        tocado = null;
      }, 0);
    },
    true,
  );

  document.addEventListener(EVENTO_VOZ_PEDIDA, () => {
    esperando = tocado;
  });

  document.addEventListener(EVENTO_VOZ_INICIO, evento => {
    const { texto } = (evento as CustomEvent<DetalleVoz>).detail;
    limpiar();
    indicador.classList.remove('hidden');
    indicador.classList.add('flex');
    if (esperando) {
      resaltado = esperando;
      resaltado.classList.add(CLASE_BOTON);
    }
    esperando = null;
    const frase = frasearmada();
    if (frase && esLaFrase(texto, frase.textos)) frase.zona.classList.add(CLASE_ZONA);
  });

  document.addEventListener(EVENTO_VOZ_PALABRA, evento => {
    const { texto, indice } = (evento as CustomEvent<DetalleVoz>).detail;
    const frase = frasearmada();
    if (!frase || indice === undefined || !esLaFrase(texto, frase.textos)) return;
    const actual = indiceDePalabra(frase.textos, indice);
    frase.items.forEach((item, i) => item.classList.toggle(CLASE_ITEM, i === actual));
  });

  document.addEventListener(EVENTO_VOZ_FIN, limpiar);

  function limpiar(): void {
    indicador.classList.add('hidden');
    indicador.classList.remove('flex');
    resaltado?.classList.remove(CLASE_BOTON);
    resaltado = null;
    document.querySelectorAll(`.${CLASE_ITEM}`).forEach(e => e.classList.remove(CLASE_ITEM));
    document.querySelectorAll(`.${CLASE_ZONA}`).forEach(e => e.classList.remove(CLASE_ZONA));
  }
}

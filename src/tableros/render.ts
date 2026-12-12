// Arma en pantalla un tablero (ver tipos.ts). Cada "estilo" conserva el aspecto que ya
// tenía su pantalla. Todas las clases de Tailwind están escritas completas en este
// archivo (no se arman por pedazos) para que Tailwind las encuentre al compilar.

import type { Genero } from '../voz/perfil';
import type { Color, Disposicion, Estilo, Pictograma, Seccion, Subseccion, Tablero, Tamano } from './tipos';

type PorColor = Record<Color, string>;

// ---------------------------------------------------------------------------
// Clases por color y por estilo
// ---------------------------------------------------------------------------

/** Botón de pictograma de la pantalla principal (`comunicador`). */
const BOTON_COMUNICADOR: PorColor = {
  indigo:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-50',
  azul: 'flex flex-col items-center justify-center gap-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white p-4 py-6 shadow-md transition-all duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50',
  amarillo:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-black p-6 shadow-md transition-all duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50',
  verde:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-green-500 hover:bg-green-600 text-white p-4 py-6 shadow-md transition-all duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50',
  rosa: 'flex flex-col items-center justify-center gap-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none',
  rojo: 'flex flex-col items-center justify-center gap-2 rounded-xl bg-red-500 hover:bg-red-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none',
  violeta:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white p-4 py-6 shadow-md transition-all duration-150 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50',
  naranja:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none',
  celeste:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none',
  turquesa:
    'flex flex-col items-center justify-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white p-4 py-6 shadow-md transition transform hover:scale-105 focus:outline-none',
};

/** En la pantalla principal, estos colores llevan el texto sin centrar (como estaba). */
const TEXTO_SIN_CENTRAR: ReadonlySet<Color> = new Set<Color>(['verde', 'violeta']);

/** Encabezado desplegable de la pantalla principal. */
const ENCABEZADO_COMUNICADOR: PorColor = {
  indigo:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-indigo-100 text-indigo-700 font-semibold text-lg mb-3 transition hover:bg-indigo-200 focus:outline-none',
  azul: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-blue-100 text-blue-700 font-semibold text-lg mb-3 transition hover:bg-blue-200 focus:outline-none',
  amarillo:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-yellow-100 text-yellow-700 font-semibold text-lg mb-3 transition hover:bg-yellow-200 focus:outline-none',
  verde:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-green-100 text-green-700 font-semibold text-lg mb-3 transition hover:bg-green-200 focus:outline-none',
  rosa: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-pink-100 text-pink-700 font-semibold text-lg mb-3 transition hover:bg-pink-200 focus:outline-none',
  rojo: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-red-100 text-red-700 font-semibold text-lg mb-3 transition hover:bg-red-200 focus:outline-none',
  violeta:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-purple-100 text-purple-700 font-semibold text-lg mb-3 transition hover:bg-purple-200 focus:outline-none',
  naranja:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-orange-100 text-orange-700 font-semibold text-lg mb-3 transition hover:bg-orange-200 focus:outline-none',
  celeste:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-cyan-100 text-cyan-700 font-semibold text-lg mb-3 transition hover:bg-cyan-200 focus:outline-none',
  turquesa:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-teal-100 text-teal-700 font-semibold text-lg mb-3 transition hover:bg-teal-200 focus:outline-none',
};

/** Encabezado desplegable de Carson (igual al anterior, con sombra). */
const ENCABEZADO_CARSON: PorColor = {
  indigo:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-indigo-100 text-indigo-700 font-semibold text-lg mb-3 transition hover:bg-indigo-200 focus:outline-none shadow-sm',
  azul: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-blue-100 text-blue-700 font-semibold text-lg mb-3 transition hover:bg-blue-200 focus:outline-none shadow-sm',
  amarillo:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-yellow-100 text-yellow-700 font-semibold text-lg mb-3 transition hover:bg-yellow-200 focus:outline-none shadow-sm',
  verde:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-green-100 text-green-700 font-semibold text-lg mb-3 transition hover:bg-green-200 focus:outline-none shadow-sm',
  rosa: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-pink-100 text-pink-700 font-semibold text-lg mb-3 transition hover:bg-pink-200 focus:outline-none shadow-sm',
  rojo: 'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-red-100 text-red-700 font-semibold text-lg mb-3 transition hover:bg-red-200 focus:outline-none shadow-sm',
  violeta:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-purple-100 text-purple-700 font-semibold text-lg mb-3 transition hover:bg-purple-200 focus:outline-none shadow-sm',
  naranja:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-orange-100 text-orange-700 font-semibold text-lg mb-3 transition hover:bg-orange-200 focus:outline-none shadow-sm',
  celeste:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-cyan-100 text-cyan-700 font-semibold text-lg mb-3 transition hover:bg-cyan-200 focus:outline-none shadow-sm',
  turquesa:
    'w-full flex items-center justify-between px-4 py-3 rounded-xl bg-teal-100 text-teal-700 font-semibold text-lg mb-3 transition hover:bg-teal-200 focus:outline-none shadow-sm',
};

/** Ícono (Material Icons) de un encabezado de Carson. */
const ICONO_ENCABEZADO_CARSON: PorColor = {
  indigo: 'material-icons-round mr-2 text-indigo-500 text-3xl',
  azul: 'material-icons-round mr-2 text-blue-500 text-3xl',
  amarillo: 'material-icons-round mr-2 text-yellow-500 text-3xl',
  verde: 'material-icons-round mr-2 text-green-500 text-3xl',
  rosa: 'material-icons-round mr-2 text-pink-500 text-3xl',
  rojo: 'material-icons-round mr-2 text-red-500 text-3xl',
  violeta: 'material-icons-round mr-2 text-purple-500 text-3xl',
  naranja: 'material-icons-round mr-2 text-orange-500 text-3xl',
  celeste: 'material-icons-round mr-2 text-cyan-500 text-3xl',
  turquesa: 'material-icons-round mr-2 text-teal-500 text-3xl',
};

/** Botón de pictograma de Carson. */
const BOTON_CARSON: PorColor = {
  indigo:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-indigo-50 border border-indigo-100',
  azul: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-blue-50 border border-blue-100',
  amarillo:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-yellow-50 border border-yellow-100',
  verde:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-green-50 border border-green-100',
  rosa: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-pink-50 border border-pink-100',
  rojo: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-red-50 border border-red-100',
  violeta:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-purple-50 border border-purple-100',
  naranja:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-orange-50 border border-orange-100',
  celeste:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-cyan-50 border border-cyan-100',
  turquesa:
    'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-teal-50 border border-teal-100',
};

/** Botón de pictograma de "Construir frases". */
const BOTON_CONSTRUIR: PorColor = {
  indigo: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-indigo-100',
  azul: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-blue-100',
  amarillo: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-yellow-100',
  verde: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-green-100',
  rosa: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-pink-100',
  rojo: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-red-100',
  violeta: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-purple-100',
  naranja: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-orange-100',
  celeste: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-cyan-100',
  turquesa: 'pictograma-btn flex flex-col items-center bg-white rounded-xl shadow px-3 py-2 hover:bg-teal-100',
};

/** Título de sección de "Construir frases". */
const TITULO_CONSTRUIR: PorColor = {
  indigo: 'font-semibold text-base text-indigo-700 mb-2 uppercase',
  azul: 'font-semibold text-base text-blue-700 mb-2 uppercase',
  amarillo: 'font-semibold text-base text-yellow-600 mb-2 uppercase',
  verde: 'font-semibold text-base text-green-700 mb-2 uppercase',
  rosa: 'font-semibold text-base text-pink-700 mb-2 uppercase',
  rojo: 'font-semibold text-base text-red-700 mb-2 uppercase',
  violeta: 'font-semibold text-base text-purple-700 mb-2 uppercase',
  naranja: 'font-semibold text-base text-orange-700 mb-2 uppercase',
  celeste: 'font-semibold text-base text-cyan-700 mb-2 uppercase',
  turquesa: 'font-semibold text-base text-teal-700 mb-2 uppercase',
};

/** Botón de pictograma del tablero del evento (`evento`). */
const BOTON_EVENTO: PorColor = {
  indigo:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white p-4 shadow-md',
  azul:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white p-4 shadow-md',
  amarillo:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-black p-4 shadow-md',
  verde:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-green-500 hover:bg-green-600 text-white p-4 shadow-md',
  rosa:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white p-4 shadow-md',
  rojo:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-red-500 hover:bg-red-600 text-white p-4 shadow-md',
  violeta:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white p-4 shadow-md',
  naranja:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-black p-4 shadow-md',
  celeste:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white p-4 shadow-md',
  turquesa:
    'pictograma-btn flex flex-col items-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white p-4 shadow-md',
};

/** Título de sección del tablero del evento. */
const TITULO_EVENTO: PorColor = {
  indigo: 'text-base font-semibold text-indigo-700 flex items-center gap-2 mb-2',
  azul: 'text-base font-semibold text-blue-700 flex items-center gap-2 mb-2',
  amarillo: 'text-base font-semibold text-yellow-700 flex items-center gap-2 mb-2',
  verde: 'text-base font-semibold text-green-700 flex items-center gap-2 mb-2',
  rosa: 'text-base font-semibold text-pink-700 flex items-center gap-2 mb-2',
  rojo: 'text-base font-semibold text-red-700 flex items-center gap-2 mb-2',
  violeta: 'text-base font-semibold text-purple-700 flex items-center gap-2 mb-2',
  naranja: 'text-base font-semibold text-orange-700 flex items-center gap-2 mb-2',
  celeste: 'text-base font-semibold text-cyan-700 flex items-center gap-2 mb-2',
  turquesa: 'text-base font-semibold text-teal-700 flex items-center gap-2 mb-2',
};

/** Ícono de las palabras sin pictograma. */
const ICONO_PALABRA: PorColor = {
  indigo: 'material-icons-round text-3xl text-indigo-400',
  azul: 'material-icons-round text-3xl text-blue-400',
  amarillo: 'material-icons-round text-3xl text-yellow-400',
  verde: 'material-icons-round text-3xl text-green-400',
  rosa: 'material-icons-round text-3xl text-pink-400',
  rojo: 'material-icons-round text-3xl text-red-400',
  violeta: 'material-icons-round text-3xl text-purple-400',
  naranja: 'material-icons-round text-3xl text-orange-400',
  celeste: 'material-icons-round text-3xl text-cyan-400',
  turquesa: 'material-icons-round text-3xl text-teal-500',
};

/** Subtítulo de un grupo dentro de una sección de la pantalla principal. */
const SUBTITULO: PorColor = {
  indigo: 'text-indigo-700 font-semibold text-lg',
  azul: 'text-blue-700 font-semibold text-lg',
  amarillo: 'text-yellow-700 font-semibold text-lg',
  verde: 'text-green-700 font-semibold text-lg',
  rosa: 'text-pink-700 font-semibold text-lg',
  rojo: 'text-red-700 font-semibold text-lg',
  violeta: 'text-purple-700 font-semibold text-lg',
  naranja: 'text-orange-700 font-semibold text-lg',
  celeste: 'text-cyan-700 font-semibold text-lg',
  turquesa: 'text-teal-700 font-semibold text-lg',
};

const IMAGEN_POR_TAMANO: Record<Tamano, string> = {
  8: 'w-8 h-8',
  16: 'w-16 h-16',
  20: 'w-20 h-20',
  28: 'w-28 h-28',
};

const GRILLA: Record<Estilo, Record<Disposicion, string>> = {
  comunicador: {
    fluida: 'flex flex-wrap gap-2',
    'cuadricula-3': 'grid grid-cols-2 sm:grid-cols-3 gap-3',
    'cuadricula-4': 'grid grid-cols-2 sm:grid-cols-4 gap-3',
  },
  carson: {
    fluida: 'flex flex-wrap gap-2 justify-center sm:justify-start',
    'cuadricula-3': 'grid grid-cols-2 sm:grid-cols-3 gap-3',
    'cuadricula-4': 'grid grid-cols-2 sm:grid-cols-4 gap-3',
  },
  construir: {
    fluida: 'flex flex-wrap gap-2',
    'cuadricula-3': 'grid grid-cols-2 sm:grid-cols-3 gap-3',
    'cuadricula-4': 'grid grid-cols-2 sm:grid-cols-4 gap-3',
  },
  evento: {
    fluida: 'flex flex-wrap gap-2',
    'cuadricula-3': 'grid grid-cols-2 sm:grid-cols-3 gap-3',
    'cuadricula-4': 'grid grid-cols-2 sm:grid-cols-4 gap-3',
  },
};

// ---------------------------------------------------------------------------
// Armado del DOM
// ---------------------------------------------------------------------------

function el<K extends keyof HTMLElementTagNameMap>(
  etiqueta: K,
  clase?: string,
  texto?: string,
): HTMLElementTagNameMap[K] {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  if (texto !== undefined) nodo.textContent = texto;
  return nodo;
}

function crearImagen(
  ruta: string,
  alt: string | undefined,
  clase: string,
  alternativa: string | undefined,
  base: string,
): HTMLImageElement {
  const img = el('img', clase);
  img.src = base + ruta;
  if (alt !== undefined) img.alt = alt;
  if (alternativa) {
    img.addEventListener(
      'error',
      () => {
        img.src = base + alternativa;
      },
      { once: true },
    );
  }
  return img;
}

function claseTamanoTexto(p: Pictograma): string {
  if (p.tamanoTexto === 'chico') return 'text-[10px] font-medium text-center';
  if (p.tamanoTexto === 'mediano') return 'text-sm font-medium';
  return 'text-xs font-medium';
}

interface Contexto {
  estilo: Estilo;
  /** Prefijo para las rutas de imagen (por ejemplo "../" en la carpeta carson). */
  base: string;
}

interface BotonVariable {
  boton: HTMLButtonElement;
  etiqueta: HTMLElement;
  pictograma: Pictograma;
  seccion: Seccion;
  colorBase: Color;
}

function colorDe(p: Pictograma, s: Seccion, genero: Genero): Color {
  return p.color ?? s.colorPorGenero?.[genero] ?? s.colorPictogramas ?? s.color;
}

function claseBotonComunicador(color: Color): string {
  return BOTON_COMUNICADOR[color];
}

function crearBoton(p: Pictograma, s: Seccion, genero: Genero, ctx: Contexto): BotonVariable {
  const color = colorDe(p, s, genero);
  const texto = p.variantes?.[genero] ?? p.texto;
  const tamano = p.tamano ?? s.tamano ?? 16;
  const boton = el('button');
  // Marca para el efecto visual de la voz (src/voz/resaltado.ts).
  boton.dataset.pictograma = '';
  let etiqueta: HTMLElement;

  if (ctx.estilo === 'comunicador') {
    boton.className = claseBotonComunicador(color);
    if (p.imagen) {
      boton.append(
        crearImagen(
          p.imagen,
          p.alt ?? texto,
          `${IMAGEN_POR_TAMANO[tamano]} object-contain mx-auto`,
          p.imagenAlternativa,
          ctx.base,
        ),
      );
    }
    etiqueta = el(
      'span',
      TEXTO_SIN_CENTRAR.has(color) ? 'text-sm font-medium' : 'text-sm font-medium text-center',
      texto,
    );
    boton.append(etiqueta);
  } else if (ctx.estilo === 'evento') {
    boton.className = BOTON_EVENTO[color];
    boton.dataset.texto = texto;
    if (p.imagen) {
      boton.append(
        crearImagen(p.imagen, p.alt ?? texto, `${IMAGEN_POR_TAMANO[tamano]} object-contain`, p.imagenAlternativa, ctx.base),
      );
    }
    etiqueta = el('span', p.tamanoTexto === 'mediano' ? 'text-sm font-medium text-center' : 'text-base text-center', texto);
    boton.append(etiqueta);
  } else {
    boton.className = ctx.estilo === 'carson' ? BOTON_CARSON[color] : BOTON_CONSTRUIR[color];
    boton.dataset.texto = texto;
    if (p.imagen) {
      boton.dataset.img = ctx.base + p.imagen;
      boton.append(
        crearImagen(
          p.imagen,
          ctx.estilo === 'construir' ? (p.alt ?? p.texto) : undefined,
          `${IMAGEN_POR_TAMANO[tamano]} object-contain mb-1`,
          p.imagenAlternativa,
          ctx.base,
        ),
      );
    } else if (p.icono ?? (p.soloTexto ? texto : undefined)) {
      boton.append(el('span', ICONO_PALABRA[color], p.icono ?? texto));
    }
    etiqueta = el('span', claseTamanoTexto(p), p.etiqueta ?? texto);
    boton.append(etiqueta);
  }
  return { boton, etiqueta, pictograma: p, seccion: s, colorBase: color };
}

function crearGrilla(s: Seccion, ctx: Contexto): HTMLDivElement {
  return el('div', GRILLA[ctx.estilo][s.disposicion]);
}

/** Una subsección se dibuja como una sección propia: su color y tamaño reemplazan a los del padre. */
function comoSeccionPropia(padre: Seccion, sub: Subseccion): Seccion {
  const { colorPictogramas: _a, colorPorGenero: _b, subsecciones: _c, ...base } = padre;
  return { ...base, color: sub.color, tamano: sub.tamano, pictogramas: sub.pictogramas };
}

function crearSeccionDesplegable(
  s: Seccion,
  genero: Genero,
  ctx: Contexto,
  variables: BotonVariable[],
): HTMLElement {
  const seccion = el('section', 'mb-4');

  const encabezado = el(
    'button',
    (ctx.estilo === 'carson' ? ENCABEZADO_CARSON : ENCABEZADO_COMUNICADOR)[s.color],
  );
  encabezado.type = 'button';
  encabezado.dataset.toggle = 'collapse';
  encabezado.dataset.target = `#panel-${s.id}`;
  const titulo = el('span', 'flex items-center');
  if (s.icono?.imagen) {
    titulo.append(
      crearImagen(s.icono.imagen, s.icono.alt ?? s.titulo, 'w-10 h-10 object-contain mr-2', undefined, ctx.base),
    );
  } else if (s.icono?.material) {
    titulo.append(el('span', ICONO_ENCABEZADO_CARSON[s.color], s.icono.material));
  }
  titulo.append(document.createTextNode(s.titulo));
  const flecha = el('span', 'material-icons-round transition-transform', 'expand_more');
  flecha.id = `icon-${s.id}`;
  encabezado.append(titulo, flecha);

  const panel = el('div', 'transition-all duration-300 overflow-hidden');
  panel.id = `panel-${s.id}`;
  panel.style.maxHeight = '0';
  const grilla = crearGrilla(s, ctx);
  for (const p of s.pictogramas) {
    const b = crearBoton(p, s, genero, ctx);
    if (p.variantes || s.colorPorGenero) variables.push(b);
    grilla.append(b.boton);
  }
  panel.append(grilla);

  for (const sub of s.subsecciones ?? []) {
    const encabezadoSub = el('div', 'mt-6 mb-2 flex items-center gap-2');
    if (sub.icono?.imagen) {
      encabezadoSub.append(
        crearImagen(sub.icono.imagen, sub.icono.alt ?? sub.titulo, 'w-8 h-8 object-contain', undefined, ctx.base),
      );
    }
    encabezadoSub.append(el('h3', SUBTITULO[sub.color], sub.titulo));
    const grillaSub = crearGrilla(s, ctx);
    const comoSeccion = comoSeccionPropia(s, sub);
    for (const p of sub.pictogramas) {
      const b = crearBoton(p, comoSeccion, genero, ctx);
      if (p.variantes) variables.push(b);
      grillaSub.append(b.boton);
    }
    panel.append(encabezadoSub, grillaSub);
  }

  seccion.append(encabezado, panel);
  return seccion;
}

function crearSeccionFija(s: Seccion, genero: Genero, ctx: Contexto, variables: BotonVariable[]): HTMLElement {
  const evento = ctx.estilo === 'evento';
  const seccion = el('section', evento ? '' : 'mb-6');
  const titulo = el('h2', (evento ? TITULO_EVENTO : TITULO_CONSTRUIR)[s.color]);
  if (evento && s.icono?.imagen) {
    titulo.append(crearImagen(s.icono.imagen, s.icono.alt ?? s.titulo, 'w-8 h-8 object-contain', undefined, ctx.base));
  }
  titulo.append(document.createTextNode(s.titulo));
  seccion.append(titulo);
  const grilla = crearGrilla(s, ctx);
  for (const p of s.pictogramas) {
    const b = crearBoton(p, s, genero, ctx);
    if (p.variantes || s.colorPorGenero) variables.push(b);
    grilla.append(b.boton);
  }
  seccion.append(grilla);
  return seccion;
}

export interface TableroDibujado {
  /** Las secciones, listas para insertar en la página. */
  secciones: HTMLElement[];
  /** Cambia los textos y colores que dependen del género del usuario. */
  aplicarGenero(genero: Genero): void;
}

/** Arma las secciones de un tablero. No toca la página: quien llama decide dónde ponerlas. */
export function dibujarTablero(tablero: Tablero, genero: Genero, base = ''): TableroDibujado {
  const ctx: Contexto = { estilo: tablero.estilo, base };
  const variables: BotonVariable[] = [];
  const secciones = tablero.secciones.map(s =>
    tablero.estilo === 'construir' || tablero.estilo === 'evento'
      ? crearSeccionFija(s, genero, ctx, variables)
      : crearSeccionDesplegable(s, genero, ctx, variables),
  );

  function aplicarGenero(nuevo: Genero): void {
    for (const v of variables) {
      const texto = v.pictograma.variantes?.[nuevo] ?? v.pictograma.texto;
      v.etiqueta.textContent = texto;
      if (tablero.estilo === 'comunicador') {
        const color = colorDe(v.pictograma, v.seccion, nuevo);
        v.boton.className = claseBotonComunicador(color);
        v.etiqueta.className = TEXTO_SIN_CENTRAR.has(color) ? 'text-sm font-medium' : 'text-sm font-medium text-center';
        const img = v.boton.querySelector('img');
        if (img && !v.pictograma.alt) img.alt = texto;
      } else {
        v.boton.dataset.texto = texto;
      }
    }
  }

  return { secciones, aplicarGenero };
}

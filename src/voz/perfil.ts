// Perfil del usuario: nombre, género y preferencias de voz.
// Se guarda en localStorage con las mismas claves que usaba la app antes, así que
// quienes ya la tienen instalada conservan su configuración.

export type Genero = 'masculino' | 'femenino';

export interface Perfil {
  nombre: string;
  genero: Genero;
  /** voiceURI de la voz elegida; vacío = elegir automáticamente */
  vozURI: string;
  /** 0.1 a 10, normal = 1 */
  tono: number;
  /** 0.1 a 10, normal = 1 */
  velocidad: number;
  /** 0 a 1 */
  volumen: number;
}

/** Lo mínimo que se necesita de localStorage (permite probar sin navegador). */
export interface Almacen {
  getItem(clave: string): string | null;
  setItem(clave: string, valor: string): void;
}

export const CLAVES = {
  nombre: 'nombre-usuario',
  genero: 'genero-seleccionado',
  vozURI: 'voz-preferencia-uri',
  tono: 'voz-tono',
  velocidad: 'voz-velocidad',
  volumen: 'voz-volumen',
} as const;

export const PERFIL_POR_DEFECTO: Perfil = {
  nombre: '',
  genero: 'masculino',
  vozURI: '',
  tono: 1,
  velocidad: 1,
  volumen: 1,
};

function almacenDelNavegador(): Almacen | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null; // modo privado o datos del sitio bloqueados
  }
}

function leerNumero(texto: string | null, porDefecto: number, minimo: number, maximo: number): number {
  if (texto === null || texto.trim() === '') return porDefecto;
  const n = Number.parseFloat(texto);
  if (!Number.isFinite(n)) return porDefecto;
  return Math.min(maximo, Math.max(minimo, n));
}

function leer(almacen: Almacen, clave: string): string | null {
  try {
    return almacen.getItem(clave);
  } catch {
    return null;
  }
}

export function leerPerfil(almacen: Almacen | null = almacenDelNavegador()): Perfil {
  if (!almacen) return { ...PERFIL_POR_DEFECTO };
  const genero = leer(almacen, CLAVES.genero);
  return {
    nombre: leer(almacen, CLAVES.nombre) ?? PERFIL_POR_DEFECTO.nombre,
    genero: genero === 'femenino' ? 'femenino' : 'masculino',
    vozURI: leer(almacen, CLAVES.vozURI) ?? PERFIL_POR_DEFECTO.vozURI,
    tono: leerNumero(leer(almacen, CLAVES.tono), PERFIL_POR_DEFECTO.tono, 0.1, 2),
    velocidad: leerNumero(leer(almacen, CLAVES.velocidad), PERFIL_POR_DEFECTO.velocidad, 0.1, 3),
    volumen: leerNumero(leer(almacen, CLAVES.volumen), PERFIL_POR_DEFECTO.volumen, 0, 1),
  };
}

/** Guarda solo los campos indicados. Devuelve false si el navegador no permitió guardar. */
export function guardarPerfil(
  cambios: Partial<Perfil>,
  almacen: Almacen | null = almacenDelNavegador(),
): boolean {
  if (!almacen) return false;
  try {
    if (cambios.nombre !== undefined) almacen.setItem(CLAVES.nombre, cambios.nombre.trim());
    if (cambios.genero !== undefined) almacen.setItem(CLAVES.genero, cambios.genero);
    if (cambios.vozURI !== undefined) almacen.setItem(CLAVES.vozURI, cambios.vozURI);
    if (cambios.tono !== undefined) almacen.setItem(CLAVES.tono, String(cambios.tono));
    if (cambios.velocidad !== undefined) almacen.setItem(CLAVES.velocidad, String(cambios.velocidad));
    if (cambios.volumen !== undefined) almacen.setItem(CLAVES.volumen, String(cambios.volumen));
    return true;
  } catch {
    return false;
  }
}

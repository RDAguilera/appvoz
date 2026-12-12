// Frases hechas: la lista de la pantalla "Frases". Los textos están en frases.json.

import type { Genero } from '../voz/perfil';

/** Una frase: texto simple, o texto con variantes según el género de quien habla. */
export type Frase = string | { texto: string; variantes?: Partial<Record<Genero, string>> };

export interface CategoriaFrases {
  titulo: string;
  frases: Frase[];
}

export interface ListaFrases {
  categorias: CategoriaFrases[];
}

/** El texto de la frase para el género del usuario ("Estoy cansado." / "Estoy cansada."). */
export function textoDeFrase(frase: Frase, genero: Genero): string {
  if (typeof frase === 'string') return frase;
  return frase.variantes?.[genero] ?? frase.texto;
}

/** Lo que dice la voz: "Me llamo..." pasa a "Me llamo <nombre>" si el usuario cargó su nombre. */
export function textoParaDecir(texto: string, nombre: string): string {
  const limpio = nombre.trim();
  if (limpio && texto.toLowerCase().startsWith('me llamo')) return `Me llamo ${limpio}`;
  return texto;
}

// Pone en cada página los tableros que le corresponden.
// En el HTML basta con un marcador: <div data-tablero="comunicador"></div>
// (con data-base="../" si la página está en una subcarpeta). El marcador se reemplaza
// por las secciones del tablero, así los scripts de la página las encuentran como siempre.

import { EVENTO_PERFIL_GUARDADO } from '../voz/ajustes';
import { leerPerfil, type Perfil } from '../voz/perfil';
import carson from './carson.json';
import comunicador from './comunicador.json';
import construirFrases from './construir-frases.json';
import eventoInteractivo from './evento-interactivo.json';
import { dibujarTablero, type TableroDibujado } from './render';
import type { Tablero } from './tipos';

export const TABLEROS: Record<string, Tablero> = {
  [comunicador.id]: comunicador as Tablero,
  [carson.id]: carson as Tablero,
  [construirFrases.id]: construirFrases as Tablero,
  [eventoInteractivo.id]: eventoInteractivo as Tablero,
};

export function iniciarTableros(): void {
  const marcadores = document.querySelectorAll<HTMLElement>('[data-tablero]');
  if (!marcadores.length) return;

  const genero = leerPerfil().genero;
  const dibujados: TableroDibujado[] = [];
  for (const marcador of marcadores) {
    const id = marcador.dataset.tablero ?? '';
    const tablero = TABLEROS[id];
    if (!tablero) {
      console.error(`No existe el tablero "${id}".`);
      continue;
    }
    const dibujado = dibujarTablero(tablero, genero, marcador.dataset.base ?? '');
    marcador.replaceWith(...dibujado.secciones);
    dibujados.push(dibujado);
  }

  // Si el usuario cambia el género en Ajustes, se actualizan los textos que dependen de él.
  document.addEventListener(EVENTO_PERFIL_GUARDADO, evento => {
    const perfil = (evento as CustomEvent<Perfil>).detail;
    for (const d of dibujados) d.aplicarGenero(perfil.genero);
  });
}

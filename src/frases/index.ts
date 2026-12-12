// Dibuja la pantalla "Frases" en el contenedor #frases-container.

import { hablar } from '../voz/motor';
import { EVENTO_PERFIL_GUARDADO } from '../voz/ajustes';
import { leerPerfil, type Perfil } from '../voz/perfil';
import datos from './frases.json';
import { textoDeFrase, textoParaDecir, type Frase, type ListaFrases } from './frases';

export const LISTA_FRASES = datos as ListaFrases;

const ICONO_PLAY =
  '<svg fill="currentColor" height="24px" viewBox="0 0 256 256" width="24px" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"></path></svg>';

interface FilaFrase {
  frase: Frase;
  texto: HTMLElement;
  boton: HTMLButtonElement;
}

export function iniciarFrases(): void {
  const contenedor = document.getElementById('frases-container');
  if (!contenedor) return;
  contenedor.innerHTML = '';

  const filas: FilaFrase[] = [];
  const genero0 = leerPerfil().genero;

  for (const categoria of LISTA_FRASES.categorias) {
    const seccion = document.createElement('section');
    seccion.className = 'mb-8';
    const titulo = document.createElement('h2');
    titulo.className = 'text-slate-800 text-2xl font-semibold leading-tight tracking-tight mb-4';
    titulo.textContent = categoria.titulo;
    const lista = document.createElement('div');
    lista.className = 'divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white shadow-sm';

    for (const frase of categoria.frases) {
      const fila = document.createElement('div');
      // data-pictograma: la fila que está sonando se resalta (ver src/voz/resaltado.ts)
      fila.dataset.pictograma = '';
      fila.className =
        'phrase-item flex items-center gap-4 px-4 py-3.5 justify-between cursor-pointer transition-colors duration-150 hover:bg-slate-50';
      const texto = document.createElement('p');
      texto.className = 'text-slate-700 text-base font-medium leading-normal flex-1';
      texto.textContent = textoDeFrase(frase, genero0);
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className =
        'play-button shrink-0 text-slate-500 p-2 rounded-full transition-colors duration-150 hover:text-blue-400';
      boton.innerHTML = ICONO_PLAY;
      boton.setAttribute('aria-label', `Decir: ${texto.textContent}`);
      fila.append(texto, boton);
      // Tocar la fila o el botón dice la frase (el clic del botón sube hasta la fila).
      fila.addEventListener('click', () => {
        hablar(textoParaDecir(texto.textContent ?? '', leerPerfil().nombre));
      });
      lista.append(fila);
      filas.push({ frase, texto, boton });
    }
    seccion.append(titulo, lista);
    contenedor.append(seccion);
  }

  // Si el usuario cambia el género en Ajustes, las frases se actualizan en el momento.
  document.addEventListener(EVENTO_PERFIL_GUARDADO, evento => {
    const perfil = (evento as CustomEvent<Perfil>).detail;
    for (const f of filas) {
      const nuevo = textoDeFrase(f.frase, perfil.genero);
      f.texto.textContent = nuevo;
      f.boton.setAttribute('aria-label', `Decir: ${nuevo}`);
    }
  });
}

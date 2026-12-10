// Ventana de "Ajustes de usuario" (nombre, género y voz), compartida por todas las páginas.
// Usa los mismos ids del HTML que ya existían, así que las páginas no cambian su estructura.

import { generoDeVoz, hablar, obtenerVoces } from './motor';
import { guardarPerfil, leerPerfil, type Genero, type Perfil } from './perfil';

/** Evento que se emite al guardar los ajustes; las páginas pueden escucharlo (p. ej. para el saludo). */
export const EVENTO_PERFIL_GUARDADO = 'perfil-guardado';

function elemento<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

async function mostrarVoces(lista: HTMLElement): Promise<void> {
  const seleccionada = leerPerfil().vozURI;
  const voces = await obtenerVoces();
  lista.replaceChildren();

  if (voces.length === 0) {
    const aviso = document.createElement('p');
    aviso.className = 'text-sm text-gray-500';
    aviso.textContent = 'Este dispositivo no tiene voces en español instaladas.';
    lista.append(aviso);
    return;
  }

  // Si el usuario nunca eligió, se marca la voz que se está usando (la primera de la lista).
  const marcada = voces.some(v => v.voiceURI === seleccionada) ? seleccionada : voces[0]?.voiceURI;

  for (const voz of voces) {
    const etiqueta = document.createElement('label');
    etiqueta.className = 'flex items-center gap-2 cursor-pointer';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'voz';
    radio.value = voz.voiceURI;
    radio.className = 'accent-blue-500';
    radio.checked = voz.voiceURI === marcada;

    const nombre = document.createElement('span');
    nombre.textContent = `${voz.name} `;
    const detalle = document.createElement('span');
    detalle.className = 'text-xs text-gray-500';
    detalle.textContent = `(${generoDeVoz(voz)})`;
    nombre.append(detalle);

    etiqueta.append(radio, nombre);
    lista.append(etiqueta);
  }
}

export function iniciarAjustes(): void {
  const modal = elemento('modal-ajustes');
  if (!modal) return; // esta página no tiene ajustes

  const botonAbrir = elemento('btn-ajustes');
  const botonCerrar = elemento('cerrar-ajustes');
  const formulario = elemento<HTMLFormElement>('form-ajustes');
  const campoNombre = elemento<HTMLInputElement>('nombre-usuario');
  const listaVoces = elemento('lista-voces');

  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Ajustes de usuario');

  const estaAbierto = () => !modal.classList.contains('hidden');

  const abrir = () => {
    const perfil = leerPerfil();
    if (campoNombre) campoNombre.value = perfil.nombre;
    const radioGenero = document.querySelector<HTMLInputElement>(
      `input[name="genero-ajustes"][value="${perfil.genero}"]`,
    );
    if (radioGenero) radioGenero.checked = true;
    if (listaVoces) void mostrarVoces(listaVoces);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.removeAttribute('aria-hidden');
    campoNombre?.focus();
  };

  const cerrar = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.setAttribute('aria-hidden', 'true');
    botonAbrir?.focus();
  };

  botonAbrir?.addEventListener('click', abrir);
  botonCerrar?.addEventListener('click', cerrar);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && estaAbierto()) cerrar();
  });

  // Al elegir una voz se guarda y se escucha una muestra.
  listaVoces?.addEventListener('change', e => {
    const radio = e.target as HTMLInputElement;
    if (radio.name !== 'voz') return;
    guardarPerfil({ vozURI: radio.value });
    hablar('Esta es una voz de ejemplo.');
  });

  formulario?.addEventListener('submit', e => {
    e.preventDefault();
    const cambios: Partial<Perfil> = {};
    if (campoNombre) cambios.nombre = campoNombre.value;
    const genero = document.querySelector<HTMLInputElement>('input[name="genero-ajustes"]:checked');
    if (genero) cambios.genero = genero.value as Genero;
    const voz = document.querySelector<HTMLInputElement>('input[name="voz"]:checked');
    if (voz) cambios.vozURI = voz.value;
    guardarPerfil(cambios);
    cerrar();
    document.dispatchEvent(new CustomEvent(EVENTO_PERFIL_GUARDADO, { detail: leerPerfil() }));
  });
}

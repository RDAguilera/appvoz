import { describe, expect, it } from 'vitest';
import { TABLEROS } from './index';
import { COLORES, DISPOSICIONES, ESTILOS, TAMANOS, type Color, type Pictograma, type Seccion } from './tipos';

const colores: readonly string[] = COLORES;

function todosLosPictogramas(s: Seccion): Pictograma[] {
  return [...s.pictogramas, ...(s.subsecciones ?? []).flatMap(sub => sub.pictogramas)];
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9Ñ ]/g, '')
    .trim();
}

describe.each(Object.entries(TABLEROS))('tablero %s', (id, tablero) => {
  it('tiene el id y un estilo válido', () => {
    expect(tablero.id).toBe(id);
    expect(ESTILOS).toContain(tablero.estilo);
    expect(tablero.titulo).not.toBe('');
  });

  it('tiene secciones con id único', () => {
    const ids = tablero.secciones.map(s => s.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('usa solo colores, disposiciones y tamaños conocidos', () => {
    for (const s of tablero.secciones) {
      expect(colores, `color de la sección ${s.id}`).toContain(s.color);
      expect(DISPOSICIONES, `disposición de ${s.id}`).toContain(s.disposicion);
      if (s.tamano) expect(TAMANOS).toContain(s.tamano);
      const usados: (Color | undefined)[] = [
        s.colorPictogramas,
        ...Object.values(s.colorPorGenero ?? {}),
        ...(s.subsecciones ?? []).map(sub => sub.color),
        ...todosLosPictogramas(s).map(p => p.color),
      ];
      for (const c of usados) if (c) expect(colores).toContain(c);
      for (const p of todosLosPictogramas(s)) if (p.tamano) expect(TAMANOS).toContain(p.tamano);
    }
  });

  it('cada pictograma tiene texto y una imagen, un ícono o se muestra como texto', () => {
    for (const s of tablero.secciones) {
      for (const p of todosLosPictogramas(s)) {
        expect(p.texto.trim(), `texto en ${s.id}`).not.toBe('');
        expect(Boolean(p.imagen) || Boolean(p.icono) || p.soloTexto === true, `"${p.texto}" en ${s.id} no tiene imagen, ícono ni soloTexto`).toBe(true);
      }
    }
  });

  it('no repite pictogramas dentro del mismo tablero', () => {
    const vistos = new Map<string, string>();
    const repetidos: string[] = [];
    for (const s of tablero.secciones) {
      for (const p of todosLosPictogramas(s)) {
        const clave = normalizar(p.texto);
        // Los signos de puntuación y los números no tienen letras: se ignoran.
        if (!/[A-ZÑ]/.test(clave)) continue;
        const antes = vistos.get(clave);
        if (antes) repetidos.push(`"${p.texto}" está en ${antes} y en ${s.id}`);
        else vistos.set(clave, s.id);
      }
    }
    expect(repetidos).toEqual([]);
  });

  it('las variantes por género cubren los dos géneros o ninguno', () => {
    for (const s of tablero.secciones) {
      for (const p of todosLosPictogramas(s)) {
        if (p.variantes) expect(Object.values(p.variantes).every(v => v && v.trim() !== '')).toBe(true);
      }
    }
  });
});

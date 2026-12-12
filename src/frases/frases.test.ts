import { describe, expect, it } from 'vitest';
import { LISTA_FRASES } from './index';
import { textoDeFrase, textoParaDecir } from './frases';

describe('textoDeFrase', () => {
  it('una frase simple es la misma para todos', () => {
    expect(textoDeFrase('Hola.', 'femenino')).toBe('Hola.');
  });

  it('usa la variante del género si existe', () => {
    const f = { texto: 'Estoy cansado.', variantes: { femenino: 'Estoy cansada.' } };
    expect(textoDeFrase(f, 'femenino')).toBe('Estoy cansada.');
    expect(textoDeFrase(f, 'masculino')).toBe('Estoy cansado.');
  });
});

describe('textoParaDecir', () => {
  it('agrega el nombre a "Me llamo..."', () => {
    expect(textoParaDecir('Me llamo...', 'Ana')).toBe('Me llamo Ana');
    expect(textoParaDecir('Me llamo...', '  Ana  ')).toBe('Me llamo Ana');
  });

  it('sin nombre, dice la frase tal cual', () => {
    expect(textoParaDecir('Me llamo...', '')).toBe('Me llamo...');
    expect(textoParaDecir('Me llamo...', '   ')).toBe('Me llamo...');
  });

  it('no toca otras frases', () => {
    expect(textoParaDecir('Buenos días.', 'Ana')).toBe('Buenos días.');
  });
});

describe('lista de frases', () => {
  const todas = LISTA_FRASES.categorias.flatMap(c => c.frases.map(f => textoDeFrase(f, 'masculino')));

  it('tiene categorías con título y frases', () => {
    expect(LISTA_FRASES.categorias.length).toBeGreaterThan(0);
    for (const c of LISTA_FRASES.categorias) {
      expect(c.titulo.trim()).not.toBe('');
      expect(c.frases.length, c.titulo).toBeGreaterThan(0);
    }
  });

  it('no repite frases', () => {
    const repetidas = todas.filter((t, i) => todas.indexOf(t) !== i);
    expect(repetidas).toEqual([]);
  });

  it('las variantes son distintas del texto y no están vacías', () => {
    for (const c of LISTA_FRASES.categorias) {
      for (const f of c.frases) {
        if (typeof f === 'string') continue;
        for (const v of Object.values(f.variantes ?? {})) {
          expect(v && v.trim() !== '' && v !== f.texto, f.texto).toBe(true);
        }
      }
    }
  });
});

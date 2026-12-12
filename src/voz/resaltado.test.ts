import { describe, expect, it } from 'vitest';
import { indiceDePalabra } from './resaltado';

describe('indiceDePalabra', () => {
  // "ESTOY HOY QUIERO": ESTOY = 0-4, HOY = 6-8, QUIERO = 10-15
  const frase = ['ESTOY', 'HOY', 'QUIERO'];

  it('encuentra la palabra donde cae el carácter', () => {
    expect(indiceDePalabra(frase, 0)).toBe(0);
    expect(indiceDePalabra(frase, 4)).toBe(0);
    expect(indiceDePalabra(frase, 6)).toBe(1);
    expect(indiceDePalabra(frase, 8)).toBe(1);
    expect(indiceDePalabra(frase, 10)).toBe(2);
    expect(indiceDePalabra(frase, 15)).toBe(2);
  });

  it('un pictograma de varias palabras ocupa todo su tramo', () => {
    const conDosPalabras = ['YO', 'NO QUIERO', 'MUCHO'];
    expect(indiceDePalabra(conDosPalabras, 3)).toBe(1);
    expect(indiceDePalabra(conDosPalabras, 8)).toBe(1);
    expect(indiceDePalabra(conDosPalabras, 11)).toBe(1);
    expect(indiceDePalabra(conDosPalabras, 12)).toBe(-1); // el espacio
    expect(indiceDePalabra(conDosPalabras, 13)).toBe(2);
  });

  it('devuelve -1 si el carácter queda fuera o en un espacio', () => {
    expect(indiceDePalabra(frase, 5)).toBe(-1);
    expect(indiceDePalabra(frase, 99)).toBe(-1);
    expect(indiceDePalabra([], 0)).toBe(-1);
  });
});

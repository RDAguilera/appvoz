import { describe, expect, it } from 'vitest';
import { elegirVoz, generoDeVoz, normalizarTexto, vocesEnEspanol, type VozInfo } from './motor';

const voz = (name: string, lang: string, extra: Partial<VozInfo> = {}): VozInfo => ({
  name,
  lang,
  voiceURI: `uri:${name}`,
  ...extra,
});

describe('normalizarTexto', () => {
  it('pasa a minúsculas el texto que está todo en mayúsculas', () => {
    expect(normalizarTexto('BUEN DÍA')).toBe('buen día');
    expect(normalizarTexto('¿CÓMO ESTÁS?')).toBe('¿cómo estás?');
  });

  it('no toca el texto con minúsculas', () => {
    expect(normalizarTexto('Hola, ¿cómo estás?')).toBe('Hola, ¿cómo estás?');
  });

  it('no toca lo que no tiene letras', () => {
    expect(normalizarTexto('123 ?!')).toBe('123 ?!');
    expect(normalizarTexto('')).toBe('');
  });
});

describe('vocesEnEspanol', () => {
  const voces = [
    voz('English', 'en-US'),
    voz('España', 'es-ES'),
    voz('Argentina', 'es-AR'),
    voz('México', 'es-MX'),
    voz('Guion bajo', 'es_419'),
  ];

  it('descarta las que no son español', () => {
    expect(vocesEnEspanol(voces).map(v => v.name)).not.toContain('English');
  });

  it('pone primero las argentinas, después las latinoamericanas y al final el resto', () => {
    expect(vocesEnEspanol(voces).map(v => v.name)).toEqual(['Argentina', 'México', 'Guion bajo', 'España']);
  });

  it('no modifica la lista original', () => {
    const copia = [...voces];
    vocesEnEspanol(voces);
    expect(voces).toEqual(copia);
  });
});

describe('elegirVoz', () => {
  const voces = [voz('English', 'en-US'), voz('España', 'es-ES'), voz('Argentina', 'es-AR')];

  it('usa la voz guardada si sigue disponible', () => {
    expect(elegirVoz(voces, 'uri:España')?.name).toBe('España');
  });

  it('si la guardada ya no existe, elige la mejor en español', () => {
    expect(elegirVoz(voces, 'uri:borrada')?.name).toBe('Argentina');
  });

  it('sin voz guardada, prefiere la argentina', () => {
    expect(elegirVoz(voces, '')?.name).toBe('Argentina');
  });

  it('si no hay voces en español, usa la primera disponible', () => {
    expect(elegirVoz([voz('English', 'en-US'), voz('Français', 'fr-FR')], '')?.name).toBe('English');
  });

  it('sin voces devuelve undefined', () => {
    expect(elegirVoz([], '')).toBeUndefined();
  });
});

describe('generoDeVoz', () => {
  it('reconoce nombres conocidos', () => {
    expect(generoDeVoz(voz('Microsoft Helena - Spanish', 'es-ES'))).toBe('Femenina');
    expect(generoDeVoz(voz('Microsoft Pablo - Spanish', 'es-ES'))).toBe('Masculina');
  });

  it('"female" no se confunde con "male"', () => {
    expect(generoDeVoz(voz('Google UK English Female', 'en-GB'))).toBe('Femenina');
    expect(generoDeVoz(voz('Google UK English Male', 'en-GB'))).toBe('Masculina');
  });

  it('usa el género que informa el navegador si el nombre no alcanza', () => {
    expect(generoDeVoz(voz('Voz 7', 'es-AR', { gender: 'female' }))).toBe('Femenina');
    expect(generoDeVoz(voz('Voz 8', 'es-AR', { gender: 'male' }))).toBe('Masculina');
  });

  it('devuelve Desconocido si no hay forma de saberlo', () => {
    expect(generoDeVoz(voz('Google español', 'es-ES'))).toBe('Desconocido');
  });
});

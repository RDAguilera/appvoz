import { describe, expect, it } from 'vitest';
import { CLAVES, guardarPerfil, leerPerfil, PERFIL_POR_DEFECTO, type Almacen } from './perfil';

function almacenFalso(inicial: Record<string, string> = {}): Almacen & { datos: Record<string, string> } {
  const datos = { ...inicial };
  return {
    datos,
    getItem: clave => (clave in datos ? (datos[clave] as string) : null),
    setItem: (clave, valor) => {
      datos[clave] = valor;
    },
  };
}

describe('leerPerfil', () => {
  it('sin datos guardados devuelve los valores por defecto', () => {
    expect(leerPerfil(almacenFalso())).toEqual(PERFIL_POR_DEFECTO);
  });

  it('sin almacenamiento disponible devuelve los valores por defecto', () => {
    expect(leerPerfil(null)).toEqual(PERFIL_POR_DEFECTO);
  });

  it('lee los datos con las mismas claves que usaba la app antes', () => {
    const perfil = leerPerfil(
      almacenFalso({
        'nombre-usuario': 'Sofía',
        'genero-seleccionado': 'femenino',
        'voz-preferencia-uri': 'uri:Helena',
        'voz-tono': '1.2',
        'voz-velocidad': '0.8',
        'voz-volumen': '0.5',
      }),
    );
    expect(perfil).toEqual({
      nombre: 'Sofía',
      genero: 'femenino',
      vozURI: 'uri:Helena',
      tono: 1.2,
      velocidad: 0.8,
      volumen: 0.5,
    });
  });

  it('ignora un género inválido', () => {
    expect(leerPerfil(almacenFalso({ [CLAVES.genero]: 'otro' })).genero).toBe('masculino');
  });

  it('ignora números inválidos y acota los que se pasan de rango', () => {
    const perfil = leerPerfil(
      almacenFalso({ [CLAVES.tono]: 'abc', [CLAVES.velocidad]: '99', [CLAVES.volumen]: '-3' }),
    );
    expect(perfil.tono).toBe(1);
    expect(perfil.velocidad).toBe(3);
    expect(perfil.volumen).toBe(0);
  });

  it('si el navegador falla al leer, usa los valores por defecto', () => {
    const roto: Almacen = {
      getItem: () => {
        throw new Error('bloqueado');
      },
      setItem: () => {},
    };
    expect(leerPerfil(roto)).toEqual(PERFIL_POR_DEFECTO);
  });
});

describe('guardarPerfil', () => {
  it('guarda solo los campos indicados', () => {
    const almacen = almacenFalso({ [CLAVES.nombre]: 'Ana' });
    expect(guardarPerfil({ genero: 'femenino' }, almacen)).toBe(true);
    expect(almacen.datos).toEqual({ [CLAVES.nombre]: 'Ana', [CLAVES.genero]: 'femenino' });
  });

  it('recorta los espacios del nombre', () => {
    const almacen = almacenFalso();
    guardarPerfil({ nombre: '  Luca  ' }, almacen);
    expect(almacen.datos[CLAVES.nombre]).toBe('Luca');
  });

  it('devuelve false si no se puede guardar', () => {
    const lleno: Almacen = {
      getItem: () => null,
      setItem: () => {
        throw new Error('cuota excedida');
      },
    };
    expect(guardarPerfil({ nombre: 'Ana' }, lleno)).toBe(false);
    expect(guardarPerfil({ nombre: 'Ana' }, null)).toBe(false);
  });

  it('lo guardado se puede volver a leer', () => {
    const almacen = almacenFalso();
    guardarPerfil({ nombre: 'Mía', genero: 'femenino', vozURI: 'uri:x', velocidad: 1.5 }, almacen);
    expect(leerPerfil(almacen)).toMatchObject({ nombre: 'Mía', genero: 'femenino', vozURI: 'uri:x', velocidad: 1.5 });
  });
});

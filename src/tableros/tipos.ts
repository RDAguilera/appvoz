// Formato de los tableros de pictogramas (los archivos .json de esta carpeta).
// Para agregar o cambiar pictogramas se edita el JSON; no hace falta tocar el HTML.

import type { Genero } from '../voz/perfil';

export const COLORES = [
  'indigo',
  'azul',
  'amarillo',
  'verde',
  'rosa',
  'rojo',
  'violeta',
  'naranja',
  'celeste',
  'turquesa',
] as const;
export type Color = (typeof COLORES)[number];

/** Cómo se acomodan los botones de una sección. */
export const DISPOSICIONES = ['fluida', 'cuadricula-3', 'cuadricula-4'] as const;
export type Disposicion = (typeof DISPOSICIONES)[number];

/** Lado de la imagen en unidades de Tailwind (16 = 64 px, 28 = 112 px). */
export const TAMANOS = [8, 16, 20, 28] as const;
export type Tamano = (typeof TAMANOS)[number];

/** Cómo se dibujan las pantallas: cada una conserva el aspecto que ya tenía. */
export const ESTILOS = ['comunicador', 'carson', 'construir', 'evento'] as const;
export type Estilo = (typeof ESTILOS)[number];

export interface Pictograma {
  /** Lo que dice la voz (y lo que se agrega a la frase). También es la etiqueta si no hay `etiqueta`. */
  texto: string;
  /** Etiqueta más corta para mostrar en el botón, si no cabe el texto completo. */
  etiqueta?: string;
  /** Ruta de la imagen, relativa a public/ (por ejemplo "img/saludos/hola.webp"). */
  imagen?: string;
  /** Nombre de un ícono de Material Icons, para palabras sin pictograma. */
  icono?: string;
  /** Palabra sin pictograma que se muestra solo como texto grande (A, DE, UN...). */
  soloTexto?: boolean;
  /** Imagen que se muestra si la principal no carga. */
  imagenAlternativa?: string;
  /** Texto alternativo de la imagen, si no es el mismo `texto`. */
  alt?: string;
  tamano?: Tamano;
  tamanoTexto?: 'chico' | 'mediano';
  /** Color propio, si no es el de la sección. */
  color?: Color;
  /** Variantes del texto según el género del usuario (por ejemplo ENOJADO / ENOJADA). */
  variantes?: Partial<Record<Genero, string>>;
}

export interface IconoSeccion {
  imagen?: string;
  /** Nombre de un ícono de Material Icons. */
  material?: string;
  alt?: string;
}

/** Grupo de pictogramas con su propio subtítulo, dentro de una sección desplegable. */
export interface Subseccion {
  titulo: string;
  color: Color;
  icono?: IconoSeccion;
  tamano?: Tamano;
  pictogramas: Pictograma[];
}

export interface Seccion {
  /** Identificador único dentro del tablero (se usa en los id del HTML). */
  id: string;
  titulo: string;
  /** Color del encabezado y, si no hay `colorPictogramas`, de los botones. */
  color: Color;
  colorPictogramas?: Color;
  /** Color que toman los botones según el género (por ejemplo rosa para femenino). */
  colorPorGenero?: Partial<Record<Genero, Color>>;
  icono?: IconoSeccion;
  disposicion: Disposicion;
  /** Tamaño habitual de las imágenes de esta sección. */
  tamano?: Tamano;
  pictogramas: Pictograma[];
  /** Grupos adicionales con subtítulo, que van debajo de los pictogramas principales. */
  subsecciones?: Subseccion[];
}

export interface Tablero {
  id: string;
  titulo: string;
  estilo: Estilo;
  secciones: Seccion[];
}

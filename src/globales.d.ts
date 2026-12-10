// Funciones que el módulo de voz deja disponibles para los scripts que todavía están
// escritos dentro de cada página HTML. Cuando esas páginas pasen a ser módulos,
// se importan directamente y esto desaparece.
export {};

declare global {
  interface Window {
    hablar: (texto: string) => boolean;
    detenerVoz: () => void;
    crearMensajeDeVoz: (texto: string) => SpeechSynthesisUtterance;
  }
}

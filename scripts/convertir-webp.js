// Convierte a WebP las imágenes PNG/JPG de public/img.
// Uso:
//   npm run webp            convierte las que todavía no tienen .webp (no borra nada)
//   npm run webp -- --borrar-originales   además borra el PNG/JPG convertido, si ya está en git
//
// Al agregar pictogramas nuevos: poné el PNG en public/img, corré "npm run webp -- --borrar-originales"
// y en el JSON del tablero escribí la ruta con .webp.
// Los íconos de la app (icon-192.png, icon-512.png) no se tocan: el manifest los pide en PNG.

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const sharp = require('sharp');

const carpeta = path.resolve(__dirname, '..', 'public', 'img');
const borrar = process.argv.includes('--borrar-originales');
// Los pictogramas son dibujos planos: "casi sin pérdida" conserva los bordes nítidos y pesa poco.
const OPCIONES = { lossless: false, nearLossless: true, quality: 90, effort: 6, alphaQuality: 100 };

// Solo se borran originales que ya están guardados en git (quedan en el historial).
// Un PNG nuevo, todavía sin commit, no se borra: sería la única copia.
function estaEnGit(archivo) {
  try {
    execFileSync('git', ['-c', 'safe.directory=*', 'ls-files', '--error-unmatch', archivo], { cwd: path.resolve(__dirname, '..'), stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function listar(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const ruta = path.join(dir, e.name);
    return e.isDirectory() ? listar(ruta) : [ruta];
  });
}

async function main() {
  const originales = listar(carpeta).filter(f => /\.(png|jpe?g)$/i.test(f));
  let antes = 0;
  let despues = 0;
  let convertidas = 0;
  const conservadas = [];
  for (const origen of originales) {
    const destino = origen.replace(/\.(png|jpe?g)$/i, '.webp');
    const pesoOrigen = fs.statSync(origen).size;
    if (!fs.existsSync(destino)) {
      await sharp(origen).webp(OPCIONES).toFile(destino);
      convertidas++;
    }
    antes += pesoOrigen;
    despues += fs.statSync(destino).size;
    if (borrar) {
      if (estaEnGit(origen)) fs.unlinkSync(origen);
      else conservadas.push(path.relative(carpeta, origen));
    }
  }
  const mb = n => (n / 1024 / 1024).toFixed(2) + ' MB';
  console.log(`${originales.length} imágenes (${convertidas} convertidas ahora).`);
  console.log(`Peso: ${mb(antes)} → ${mb(despues)} (${antes ? Math.round((1 - despues / antes) * 100) : 0}% menos).`);
  if (borrar) console.log('Se borraron los originales PNG/JPG que ya estaban en git.');
  if (conservadas.length) console.log(`Se conservaron ${conservadas.length} originales sin commit (haceles git add/commit y volvé a correr con --borrar-originales):\n  ` + conservadas.join('\n  '));
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});

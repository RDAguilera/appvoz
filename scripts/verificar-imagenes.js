// Revisa que todas las imágenes que usan las páginas existan en public/img.
// Uso: npm run verificar   (en CI se ejecuta antes de compilar)
//
// Ya no hay que mantener ninguna lista a mano: Workbox guarda para uso sin conexión
// todo lo que genera el build. Este script solo avisa de referencias rotas.

const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..');
const publico = path.join(raiz, 'public');
const paginas = [
  ...fs.readdirSync(raiz).filter(f => f.endsWith('.html')),
  ...fs.readdirSync(path.join(raiz, 'carson')).filter(f => f.endsWith('.html')).map(f => 'carson/' + f),
].filter(f => !/_Old\.html$/.test(f) && f !== 'home.html');

const patron = /["'(]((?:\.\.\/|\.\/)?img\/[^"'()]+?\.(?:png|svg|jpe?g|webp|gif))["')]/gi;
const faltantes = new Map();
let total = 0;

for (const pagina of paginas) {
  const html = fs.readFileSync(path.join(raiz, pagina), 'utf8');
  for (const [, ref] of html.matchAll(patron)) {
    total++;
    const relativa = path.posix.normalize(ref.replace(/^(\.\.\/|\.\/)+/, ''));
    if (!fs.existsSync(path.join(publico, relativa))) {
      if (!faltantes.has(relativa)) faltantes.set(relativa, new Set());
      faltantes.get(relativa).add(pagina);
    }
  }
}

// Los pictogramas de los tableros viven en src/tableros/*.json (rutas relativas a public/).
const carpetaTableros = path.join(raiz, 'src', 'tableros');
const tableros = fs.existsSync(carpetaTableros) ? fs.readdirSync(carpetaTableros).filter(f => f.endsWith('.json')) : [];
function revisarRuta(ruta, archivo) {
  total++;
  const relativa = path.posix.normalize(ruta);
  if (!fs.existsSync(path.join(publico, relativa))) {
    if (!faltantes.has(relativa)) faltantes.set(relativa, new Set());
    faltantes.get(relativa).add(archivo);
  }
}
function recorrer(valor, archivo) {
  if (Array.isArray(valor)) return valor.forEach(v => recorrer(v, archivo));
  if (valor && typeof valor === 'object') {
    for (const [clave, v] of Object.entries(valor)) {
      if ((clave === 'imagen' || clave === 'imagenAlternativa') && typeof v === 'string') revisarRuta(v, archivo);
      else recorrer(v, archivo);
    }
  }
}
for (const archivo of tableros) {
  recorrer(JSON.parse(fs.readFileSync(path.join(carpetaTableros, archivo), 'utf8')), 'src/tableros/' + archivo);
}

console.log(`${total} referencias a imágenes revisadas en ${paginas.length} páginas y ${tableros.length} tableros.`);
if (faltantes.size) {
  console.log(`\nReferencias a imágenes que no existen (${faltantes.size}):`);
  for (const [img, en] of faltantes) console.log(`  - ${img}  (en ${[...en].join(', ')})`);
  if (process.argv.includes('--estricto')) process.exit(1);
} else {
  console.log('Todas las imágenes existen.');
}

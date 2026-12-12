// Configuración de ESLint (el corrector de código). Se corre con: npm run lint
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Carpetas que no se revisan: lo generado, las dependencias, las imágenes y los archivos viejos.
  { ignores: ['dist/**', 'node_modules/**', 'public/**', '_originales_img/**', 'pictos_propios/**', 'Iconos_Nuevos/**', 'dev-dist/**', '**/service-worker (1).js'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Código de la app (corre en el navegador)
  {
    files: ['src/**/*.ts'],
    languageOptions: { globals: globals.browser },
    rules: {
      // Una variable que empieza con _ es "a propósito sin usar" (por ejemplo al descartar campos).
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true }],
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },

  // Scripts de Node (herramientas del proyecto, en CommonJS) y archivos de configuración
  {
    files: ['scripts/**/*.js', '*.config.js', '*.config.mjs'],
    languageOptions: { globals: globals.node, sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  { files: ['*.config.mjs', 'vite.config.ts'], languageOptions: { sourceType: 'module', globals: globals.node } },
);

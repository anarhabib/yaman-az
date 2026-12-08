import prettierConfig from 'eslint-config-prettier/flat';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

const readableCodeRules = {
  'max-lines': ['error', 200],
  'max-lines-per-function': [
    'error',
    { max: 30, skipBlankLines: true, skipComments: true },
  ],
  'max-depth': ['error', 3],
  'padding-line-between-statements': [
    'error',
    { blankLine: 'always', prev: '*', next: 'return' },
    { blankLine: 'always', prev: '*', next: 'function' },
    { blankLine: 'always', prev: 'function', next: '*' },
  ],
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  { rules: readableCodeRules },
  globalIgnores([
    '.claude/**',
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;

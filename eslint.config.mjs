import js from '@eslint/js';
import globals from 'globals';

const markup = 'Text never becomes markup: build elements with h() and el().';

export default [
  {ignores: ['node_modules/']},
  js.configs.recommended,
  {
    files: ['js/**/*.mjs'],
    languageOptions: {globals: globals.browser},
    rules: {
      curly: ['error', 'multi-line'],
      eqeqeq: 'error',
      'no-else-return': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-shadow': 'off',
      'no-unused-vars': ['error', {caughtErrors: 'none'}],
      'no-use-before-define': ['error', {functions: false, variables: false}],
      'no-var': 'error',
      'object-shorthand': 'error',
      'one-var': ['error', 'never'],
      'prefer-arrow-callback': 'error',
      'prefer-const': ['error', {destructuring: 'all'}],
      'prefer-template': 'error',
      'no-restricted-properties': [
        'error',
        {property: 'innerHTML', message: markup},
        {property: 'outerHTML', message: markup},
        {property: 'insertAdjacentHTML', message: markup},
        {object: 'document', property: 'write', message: markup},
      ],
    },
  },
  {files: ['js/*.js'], languageOptions: {sourceType: 'script', globals: globals.browser}},
  {files: ['tests/**/*.mjs', 'tools/*.mjs', '*.mjs'], languageOptions: {globals: globals.node}},
];

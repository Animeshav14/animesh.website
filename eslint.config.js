import react from 'eslint-plugin-react';
import globals from 'globals';
import js from '@eslint/js';
export default [
  {
    files: ['**/*.{js,mjs,jsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react },
    rules: { ...js.configs.recommended.rules, 'react/jsx-uses-vars': 'error', 'react/jsx-key': 'error' },
  },
];

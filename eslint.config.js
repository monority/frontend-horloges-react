import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'playwright-report', 'test-results'] },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks':    reactHooks,
      'react-refresh':  reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,

      // TypeScript — unused symbols are already caught by tsc (noUnusedLocals)
      '@typescript-eslint/no-unused-vars': ['warn', {
        varsIgnorePattern: '^[A-Z_]|^_',
        argsIgnorePattern: '^_',
      }],
      'no-unused-vars': 'off',

      // React Refresh — warn on non-component exports
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // Compiler perf heuristics — advisory in this codebase
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',

      // Qualité
      'no-console':           ['warn', { allow: ['warn', 'error'] }],
      'no-debugger':          'error',
      'no-duplicate-imports': 'error',
      'prefer-const':         'warn',
      'no-var':               'error',
      'eqeqeq':               ['error', 'always'],
    },
  },
  // TS resolves globals itself (React UMD namespace, process in configs) —
  // keeping no-undef on would only produce false positives.
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-undef': 'off',
    },
  },
);
